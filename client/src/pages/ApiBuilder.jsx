import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, X, Save, AlertCircle } from 'lucide-react';
import api from '../services/api';

const ApiBuilder = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    collectionName: '',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  });
  
  const [fields, setFields] = useState([
    { name: 'title', type: 'string', required: true }
  ]);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const addField = () => {
    setFields([...fields, { name: '', type: 'string', required: false }]);
  };

  const removeField = (index) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const handleFieldChange = (index, key, value) => {
    const updated = [...fields];
    updated[index][key] = value;
    setFields(updated);
  };

  const handleMethodToggle = (method) => {
    const updatedMethods = formData.methods.includes(method)
      ? formData.methods.filter(m => m !== method)
      : [...formData.methods, method];
    setFormData({ ...formData, methods: updatedMethods });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (fields.some(f => !f.name.trim())) {
        throw new Error('All fields must have a valid name');
      }

      await api.post('/configs', { ...formData, fields });
      navigate('/app/apis');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error saving API');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="mb-8 border-b border-border pb-6">
         <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Create API Schema</h1>
         <p className="text-sm text-textMuted">Define your collection and data model. Endpoints will be generated automatically.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-500 text-sm rounded-lg p-4 flex items-center gap-3">
            <AlertCircle size={18} /> {error}
          </div>
        )}

        {/* Basic Info */}
        <section className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="px-6 py-4 border-b border-border bg-dark/50">
             <h2 className="text-sm font-semibold text-white">General Settings</h2>
          </div>
          <div className="p-6 grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-textMuted uppercase tracking-wide mb-2">Display Name</label>
              <input
                type="text"
                required
                className="w-full"
                placeholder="e.g. Products"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-textMuted uppercase tracking-wide mb-2">Collection ID</label>
              <div className="relative">
                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted text-sm">/api/live/</span>
                 <input
                   type="text"
                   required
                   pattern="^[a-zA-Z0-9_]+$"
                   className="w-full pl-24 font-mono text-sm"
                   placeholder="products"
                   value={formData.collectionName}
                   onChange={(e) => setFormData({ ...formData, collectionName: e.target.value })}
                 />
              </div>
            </div>
            
            <div className="md:col-span-2 mt-2">
              <label className="block text-xs font-semibold text-textMuted uppercase tracking-wide mb-3">Allowed Methods</label>
              <div className="flex flex-wrap gap-3">
                {['GET', 'POST', 'PUT', 'DELETE'].map(method => {
                  const isActive = formData.methods.includes(method);
                  return (
                     <button
                        key={method}
                        type="button"
                        onClick={() => handleMethodToggle(method)}
                        className={`px-4 py-1.5 rounded-md text-xs font-mono font-semibold transition-colors border ${
                           isActive 
                           ? 'bg-primary/10 border-primary/50 text-primary' 
                           : 'bg-dark border-border text-textMuted hover:text-white hover:border-gray-600'
                        }`}
                     >
                        {method}
                     </button>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Schema Builder */}
        <section className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="px-6 py-4 border-b border-border bg-dark/50 flex justify-between items-center">
             <h2 className="text-sm font-semibold text-white">Data Fields</h2>
             <button
               type="button"
               onClick={addField}
               className="text-xs font-semibold text-primary hover:text-white transition-colors flex items-center gap-1 bg-primary/10 px-3 py-1.5 rounded-md"
             >
               <Plus size={14} /> Add Field
             </button>
          </div>
          
          <div className="p-6 space-y-3 bg-[#0f0f0f]">
            {fields.length === 0 && <p className="text-sm text-textMuted italic text-center py-4">No fields defined.</p>}
            {fields.map((field, index) => (
              <div key={index} className="flex flex-col md:flex-row items-center gap-3 bg-dark p-3 rounded-lg border border-border">
                <input
                  type="text"
                  required
                  placeholder="field_name"
                  className="flex-1 w-full md:w-auto font-mono text-sm bg-card"
                  value={field.name}
                  onChange={(e) => handleFieldChange(index, 'name', e.target.value)}
                />
                <select
                  className="w-full md:w-40 font-mono text-sm bg-card"
                  value={field.type}
                  onChange={(e) => handleFieldChange(index, 'type', e.target.value)}
                >
                  <option value="string">String</option>
                  <option value="number">Number</option>
                  <option value="boolean">Boolean</option>
                  <option value="date">Date</option>
                </select>
                <label className="flex items-center gap-2 text-sm text-textMuted w-full md:w-28 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={field.required}
                    onChange={(e) => handleFieldChange(index, 'required', e.target.checked)}
                    className="rounded border-border bg-card text-primary focus:ring-primary h-4 w-4"
                  />
                  Required
                </label>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeField(index)}
                    className="text-textMuted hover:text-red-500 transition-colors p-2 md:p-0 ml-auto"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="flex justify-end border-t border-border pt-6">
          <button
            type="submit"
            disabled={loading}
            className="bg-white text-black hover:bg-gray-200 px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? 'Generating...' : <><Save size={16} /> Deploy Endpoint</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApiBuilder;
