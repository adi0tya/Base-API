const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const ApiConfig = require('../models/ApiConfig');
const RequestLog = require('../models/RequestLog');
const { ObjectId } = require('mongodb');

// Helper to validate the request body against the configured fields
const validateBody = (body, fields) => {
  const errors = [];
  const normalizedBody = {};
  
  fields.forEach(field => {
    const value = body[field.name];
    
    // Check required
    if (field.required && (value === undefined || value === null || value === '')) {
      errors.push(`Field '${field.name}' is required.`);
      return;
    }
    
    if (value !== undefined && value !== null) {
      // Type checking
      if (field.type === 'string' && typeof value !== 'string') {
        errors.push(`Field '${field.name}' must be a string.`);
      } else if (field.type === 'number' && typeof value !== 'number') {
        // try casting
        if (isNaN(Number(value))) {
          errors.push(`Field '${field.name}' must be a number.`);
        } else {
          normalizedBody[field.name] = Number(value);
        }
      } else if (field.type === 'boolean' && typeof value !== 'boolean') {
        if (value === 'true' || value === 'false') {
          normalizedBody[field.name] = value === 'true';
        } else {
          errors.push(`Field '${field.name}' must be a boolean.`);
        }
      } else if (field.type === 'date') {
        if (isNaN(Date.parse(value))) {
          errors.push(`Field '${field.name}' must be a valid date string.`);
        } else {
          normalizedBody[field.name] = new Date(value);
        }
      } else {
         normalizedBody[field.name] = value;
      }
    }
  });

  return { errors, normalizedBody };
};

// Core Dynamic Engine middleware
const dynamicApiEngine = async (req, res) => {
  const startTime = Date.now();
  const { collection: originalCollectionName, id } = req.params;
  const method = req.method; // 'GET', 'POST', 'PUT', 'DELETE'
  
  // Clean collection name to remove any .json extensions or query params
  const collectionName = originalCollectionName.split('.')[0].trim();

  try {
    // 1. Find the ApiConfig for this collection
    const apiConfig = await ApiConfig.findOne({ collectionName });

    if (!apiConfig) {
      return res.status(404).json({ error: `API endpoint '/api/live/${collectionName}' not found.` });
    }

    if (!apiConfig.isActive) {
      return res.status(403).json({ error: 'This API is currently inactive.' });
    }

    if (!apiConfig.methods.includes(method)) {
      return res.status(405).json({ error: `Method ${method} is not allowed on this API.` });
    }

    // 2. Access the raw mongodb collection using mongoose connection
    const dbCollection = mongoose.connection.db.collection(`live_${collectionName}`);

    let responseData;
    let statusCode = 200;

    // 3. Process Request based on Methods
    if (method === 'GET') {
      if (id) {
        // GET BY ID
        try {
          const doc = await dbCollection.findOne({ _id: new ObjectId(id) });
          if (!doc) {
            statusCode = 404;
            responseData = { error: 'Document not found.' };
          } else {
            responseData = doc;
          }
        } catch (err) {
          statusCode = 400;
          responseData = { error: 'Invalid ID format.' };
        }
      } else {
        // GET ALL
        const docs = await dbCollection.find({}).toArray();
        responseData = docs;
      }
    } 
    else if (method === 'POST') {
      // Validate Payload
      const { errors, normalizedBody } = validateBody(req.body, apiConfig.fields);
      if (errors.length > 0) {
        statusCode = 400;
        responseData = { errors };
      } else {
        // Insert DB
        normalizedBody.createdAt = new Date();
        const result = await dbCollection.insertOne(normalizedBody);
        responseData = { _id: result.insertedId, ...normalizedBody };
        statusCode = 201;
      }
    } 
    else if (method === 'PUT') {
      if (!id) {
         statusCode = 400;
         responseData = { error: 'ID is required to update.' };
      } else {
         const { errors, normalizedBody } = validateBody(req.body, apiConfig.fields);
         if (errors.length > 0) {
            statusCode = 400;
            responseData = { errors };
         } else {
            try {
              normalizedBody.updatedAt = new Date();
              const result = await dbCollection.findOneAndUpdate(
                { _id: new ObjectId(id) },
                { $set: normalizedBody },
                { returnDocument: 'after' }
              );
              if (!result.value && !result) {
                 // Mongo node driver 6 returns modified result object differently
                 // The actual updated doc is in the result (depending on mongo driver version)
                 // Check if result has value
              }
              // simplify 
              await dbCollection.updateOne({ _id: new ObjectId(id) }, { $set: normalizedBody });
              const updatedDoc = await dbCollection.findOne({ _id: new ObjectId(id) });
              
              if (!updatedDoc) {
                statusCode = 404;
                responseData = { error: 'Document not found.' };
              } else {
                responseData = updatedDoc;
              }
            } catch (err) {
              statusCode = 400;
              responseData = { error: 'Invalid ID format or Database error.' };
            }
         }
      }
    } 
    else if (method === 'DELETE') {
       if (!id) {
         statusCode = 400;
         responseData = { error: 'ID is required to delete.' };
       } else {
          try {
             const result = await dbCollection.deleteOne({ _id: new ObjectId(id) });
             if (result.deletedCount === 0) {
                statusCode = 404;
                responseData = { error: 'Document not found.' };
             } else {
                responseData = { message: 'Document successfully deleted.', id };
             }
          } catch(err) {
             statusCode = 400;
             responseData = { error: 'Invalid ID format.' };
          }
       }
    }

    // 4. Log the request asynchronously (fire and forget)
    RequestLog.create({
      userId: apiConfig.userId, // keep track of the API owner 
      apiConfigId: apiConfig._id,
      method,
      endpoint: req.originalUrl,
      statusCode,
      responseTime: Date.now() - startTime
    }).catch(e => console.error('Failed to log request', e));

    return res.status(statusCode).json(responseData);

  } catch (error) {
    console.error('Dynamic Engine Error', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Handle generic live routes
router.all('/:collection', dynamicApiEngine);
router.all('/:collection/:id', dynamicApiEngine);

module.exports = router;
