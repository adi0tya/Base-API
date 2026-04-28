const ApiConfig = require('../models/ApiConfig');

const getApis = async (req, res) => {
  try {
    const apis = await ApiConfig.find({ userId: req.user.id });
    res.status(200).json(apis);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getApiById = async (req, res) => {
  try {
    const api = await ApiConfig.findById(req.params.id);
    if (!api) return res.status(404).json({ message: 'API not found' });
    if (api.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });
    
    res.status(200).json(api);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createApi = async (req, res) => {
  try {
    const { name, collectionName, fields, methods } = req.body;

    if (!name || !collectionName || !fields || fields.length === 0) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const exists = await ApiConfig.findOne({ collectionName });
    if (exists) {
      return res.status(400).json({ message: `Collection name ${collectionName} already taken, please choose another.` });
    }

    const api = await ApiConfig.create({
      userId: req.user.id,
      name,
      collectionName,
      fields,
      methods: methods || ['GET', 'POST', 'PUT', 'DELETE']
    });

    res.status(201).json(api);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error creating API' });
  }
};

const updateApi = async (req, res) => {
  try {
    const api = await ApiConfig.findById(req.params.id);
    if (!api) return res.status(404).json({ message: 'API not found' });
    if (api.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    // Ensure we don't change collectionName to something already taken by outside users
    if (req.body.collectionName && req.body.collectionName !== api.collectionName) {
      const exists = await ApiConfig.findOne({ collectionName: req.body.collectionName });
      if (exists) {
        return res.status(400).json({ message: `Collection name ${req.body.collectionName} already taken.` });
      }
    }

    const updatedApi = await ApiConfig.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedApi);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const toggleApiStatus = async (req, res) => {
  try {
    const api = await ApiConfig.findById(req.params.id);
    if (!api) return res.status(404).json({ message: 'API not found' });
    if (api.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    api.isActive = !api.isActive;
    await api.save();

    res.status(200).json(api);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteApi = async (req, res) => {
  try {
    const api = await ApiConfig.findById(req.params.id);
    if (!api) return res.status(404).json({ message: 'API not found' });
    if (api.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    await api.deleteOne();
    res.status(200).json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const apis = await ApiConfig.find({ userId: req.user.id });
    const RequestLog = require('../models/RequestLog');
    
    // In a real app we'd aggregate. Here just simple counts.
    const activeApis = apis.filter(api => api.isActive).length;
    const totalApis = apis.length;
    
    // We could find recent request logs. 
    // Just sum request logs for users APIs
    const apiIds = apis.map(a => a._id);
    const totalRequests = await RequestLog.countDocuments({ apiConfigId: { $in: apiIds } });

    res.json({ totalApis, activeApis, totalRequests });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getApis,
  getApiById,
  createApi,
  updateApi,
  deleteApi,
  toggleApiStatus,
  getDashboardStats
};
