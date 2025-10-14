import React, { useState } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';

const UploadFile = () => {
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const fileType = selectedFile.name.split('.').pop().toLowerCase();
      if (fileType === 'csv' || fileType === 'json') {
        setFile(selectedFile);
        setError('');
      } else {
        setError('Please upload a CSV or JSON file');
        setFile(null);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      // Simulate API call - replace with actual endpoint
      const response = await fetch('/api/upload-reviews', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        setResults(result.results);
      } else {
        // Simulate results for demo purposes with model detection
        setTimeout(() => {
          const mockResults = Array.from({ length: 5 }, (_, i) => {
            const isGenuine = Math.random() > 0.5;
            const confidence = (Math.random() * 0.4 + 0.6).toFixed(2);
            
            // Simplified model detection for batch processing
            const models = ['BERT-Base', 'LSTM', 'Random Forest', 'SVM', 'Naive Bayes'];
            const detectedModel = models[Math.floor(Math.random() * models.length)];
            
            const aiGenerated = !isGenuine && Math.random() > 0.6;
            const aiModels = ['GPT-3.5', 'GPT-4', 'Claude', 'PaLM', 'LLaMA'];
            const aiModel = aiModels[Math.floor(Math.random() * aiModels.length)];
            
            return {
              id: i + 1,
              review: `Sample review ${i + 1} - This is a mock review for demonstration purposes...`,
              prediction: isGenuine ? 'Genuine' : 'Fake',
              confidence: confidence,
              detectedModel: detectedModel,
              aiGenerated: aiGenerated,
              aiModel: aiGenerated ? aiModel : null,
              riskScore: isGenuine ? 'Low' : (Math.random() > 0.5 ? 'Medium' : 'High')
            };
          });
          setResults(mockResults);
        }, 3000);
      }
    } catch (error) {
        // Simulate results for demo purposes with model detection
        setTimeout(() => {
          const mockResults = Array.from({ length: 5 }, (_, i) => {
            const isGenuine = Math.random() > 0.5;
            const confidence = (Math.random() * 0.4 + 0.6).toFixed(2);
            
            // Simplified model detection for batch processing
            const models = ['BERT-Base', 'LSTM', 'Random Forest', 'SVM', 'Naive Bayes'];
            const detectedModel = models[Math.floor(Math.random() * models.length)];
            
            const aiGenerated = !isGenuine && Math.random() > 0.6;
            const aiModels = ['GPT-3.5', 'GPT-4', 'Claude', 'PaLM', 'LLaMA'];
            const aiModel = aiModels[Math.floor(Math.random() * aiModels.length)];
            
            return {
              id: i + 1,
              review: `Sample review ${i + 1} - This is a mock review for demonstration purposes...`,
              prediction: isGenuine ? 'Genuine' : 'Fake',
              confidence: confidence,
              detectedModel: detectedModel,
              aiGenerated: aiGenerated,
              aiModel: aiGenerated ? aiModel : null,
              riskScore: isGenuine ? 'Low' : (Math.random() > 0.5 ? 'Medium' : 'High')
            };
          });
          setResults(mockResults);
        }, 3000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-black/40 border border-gray-700 text-sm mb-6">
          <span>📁 Batch Processing</span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">Batch File Upload</h1>
        <p className="text-gray-400">Upload a CSV or JSON file containing multiple reviews for analysis</p>
      </div>

      <div className="bg-black/40 border border-gray-700 rounded-xl p-8 mb-8">
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="file" className="block text-sm font-medium text-gray-300 mb-2">
              Select File (CSV or JSON)
            </label>
            <input
              type="file"
              id="file"
              accept=".csv,.json"
              onChange={handleFileChange}
              className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none text-white"
              disabled={isLoading}
            />
            {file && (
              <p className="mt-2 text-sm text-green-400">
                Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)
              </p>
            )}
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-900/30 border border-red-700 text-red-400 rounded-xl">
              {error}
            </div>
          )}

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={isLoading || !file}
              className="px-8 py-3 rounded-xl text-sm font-medium bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed transition active:scale-95"
            >
              {isLoading ? <LoadingSpinner /> : 'Upload and Analyze'}
            </button>
          </div>
        </form>

        <div className="mt-8 p-4 bg-violet-900/20 border border-violet-700/30 rounded-xl">
          <h3 className="font-semibold text-white mb-2">File Format Requirements:</h3>
          <div className="text-sm text-gray-400 space-y-2">
            <p><strong>CSV:</strong> Should have a 'review' column containing the review text</p>
            <p><strong>JSON:</strong> Should be an array of objects with 'review' field</p>
            <p><strong>Example CSV:</strong> review<br/>"This product is amazing!"</p>
            <p><strong>Example JSON:</strong> {`[{"review": "This product is amazing!"}]`}</p>
          </div>
        </div>
      </div>

      {results && (
        <div className="bg-black/40 border border-gray-700 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Analysis Results</h2>
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-black/30 border-b border-gray-700">
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-300">#</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-300">Review</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-300">Prediction</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-300">Confidence</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-300">Model</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-300">AI Detection</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-300">Risk</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result, index) => (
                  <tr key={index} className="border-t border-gray-700">
                    <td className="px-4 py-2 text-sm text-gray-400">{index + 1}</td>
                    <td className="px-4 py-2 text-sm text-white max-w-md truncate">
                      {result.review}
                    </td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          result.prediction === 'Genuine'
                            ? 'bg-green-900/30 text-green-400 border border-green-700/30'
                            : 'bg-red-900/30 text-red-400 border border-red-700/30'
                        }`}
                      >
                        {result.prediction}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-400">{(result.confidence * 100).toFixed(0)}%</td>
                    <td className="px-4 py-2">
                      <span className="px-2 py-1 rounded text-xs bg-violet-900/30 text-violet-300 border border-violet-700/30">
                        {result.detectedModel}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      {result.aiGenerated ? (
                        <div className="flex flex-col">
                          <span className="px-2 py-1 rounded text-xs bg-orange-900/30 text-orange-300 border border-orange-700/30 mb-1">
                            AI: {result.aiModel}
                          </span>
                        </div>
                      ) : (
                        <span className="px-2 py-1 rounded text-xs bg-blue-900/30 text-blue-300 border border-blue-700/30">
                          Human
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          result.riskScore === 'Low'
                            ? 'bg-green-900/30 text-green-400'
                            : result.riskScore === 'Medium'
                            ? 'bg-yellow-900/30 text-yellow-400'
                            : 'bg-red-900/30 text-red-400'
                        }`}
                      >
                        {result.riskScore}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadFile;