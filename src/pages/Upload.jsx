import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { toast } from 'react-toastify';
import { Upload as UploadIcon, Settings, Image as ImageIcon, Check } from 'lucide-react';

export default function Upload() {
    const [file, setFile] = useState(null);
    const [operation, setOperation] = useState('resize'); // resize, reduce, resize-reduce
    const [width, setWidth] = useState('');
    const [height, setHeight] = useState('');
    const [quality, setQuality] = useState(0.8);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return toast.error('Please select a file');

        setLoading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            let endpoint = '/image/upload';

            if (operation === 'resize') {
                endpoint = '/image/resize';
                formData.append('width', width);
                formData.append('height', height);
            } else if (operation === 'reduce') {
                endpoint = '/image/reduce';
                formData.append('quality', quality);
            } else if (operation === 'resize-reduce') {
                endpoint = '/image/resize-reduce';
                formData.append('width', width);
                formData.append('height', height);
                formData.append('quality', quality);
            }

            await api.post(endpoint, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            toast.success('Image processed successfully!');
            navigate('/history');
        } catch (error) {
            toast.error('Operation failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="p-8 border-b border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-800">Process Image</h2>
                    <p className="text-gray-600 mt-1">Choose your operation and settings</p>
                </div>

                <div className="p-8">
                    <div className="flex space-x-4 mb-8">
                        {['resize', 'reduce', 'resize-reduce'].map((op) => (
                            <button
                                key={op}
                                onClick={() => setOperation(op)}
                                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${operation === op
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                {op === 'resize' && 'Resize'}
                                {op === 'reduce' && 'Compress'}
                                {op === 'resize-reduce' && 'Resize & Compress'}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-500 transition-colors cursor-pointer relative">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <div className="space-y-4">
                                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
                                    {file ? <Check className="w-8 h-8" /> : <UploadIcon className="w-8 h-8" />}
                                </div>
                                <div>
                                    <p className="text-lg font-medium text-gray-800">
                                        {file ? file.name : 'Click to upload or drag and drop'}
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : 'SVG, PNG, JPG or GIF'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {(operation === 'resize' || operation === 'resize-reduce') && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Width (px)</label>
                                        <input
                                            type="number"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                            value={width}
                                            onChange={(e) => setWidth(e.target.value)}
                                            placeholder="e.g. 1920"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Height (px)</label>
                                        <input
                                            type="number"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                            value={height}
                                            onChange={(e) => setHeight(e.target.value)}
                                            placeholder="e.g. 1080"
                                        />
                                    </div>
                                </>
                            )}

                            {(operation === 'reduce' || operation === 'resize-reduce') && (
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Quality: {Math.round(quality * 100)}%
                                    </label>
                                    <input
                                        type="range"
                                        min="0.1"
                                        max="1"
                                        step="0.1"
                                        value={quality}
                                        onChange={(e) => setQuality(parseFloat(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                    />
                                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                                        <span>Low Quality</span>
                                        <span>High Quality</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-200"
                        >
                            {loading ? 'Processing...' : 'Start Processing'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
