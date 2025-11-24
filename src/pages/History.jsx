import { useEffect, useState } from 'react';
import api from '../services/api';
import { Download, Trash2, Calendar, HardDrive } from 'lucide-react';
import { toast } from 'react-toastify';

export default function History() {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const res = await api.get('/user/history');
            setImages(res.data);
        } catch (error) {
            toast.error('Failed to load history');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await api.delete(`/image/${id}`);
            setImages(images.filter((img) => img.id !== id));
            toast.success('Image deleted');
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    const handleDownload = async (id, filename) => {
        try {
            const response = await api.get(`/image/download/${id}`, {
                responseType: 'blob',
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `processed_${id}.jpg`); // Ideally get filename from header
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            toast.error('Download failed');
        }
    };

    if (loading) return <div className="text-center py-12">Loading...</div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Processing History</h2>
                <span className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-medium">
                    {images.length} Images
                </span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {images.map((image) => (
                    <div key={image.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-6 space-y-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 mb-2">
                                        {image.type || 'UPLOAD'}
                                    </span>
                                    <div className="flex items-center text-sm text-gray-500">
                                        <Calendar className="w-4 h-4 mr-2" />
                                        {new Date(image.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Original Size:</span>
                                    <span className="font-medium">{(image.sizeBefore / 1024).toFixed(1)} KB</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Processed Size:</span>
                                    <span className="font-medium text-green-600">{(image.sizeAfter / 1024).toFixed(1)} KB</span>
                                </div>
                                {image.sizeBefore > image.sizeAfter && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Saved:</span>
                                        <span className="font-bold text-green-600">
                                            {((1 - image.sizeAfter / image.sizeBefore) * 100).toFixed(1)}%
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="flex space-x-3 pt-4 border-t border-gray-50">
                                <button
                                    onClick={() => handleDownload(image.id)}
                                    className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                                >
                                    <Download className="w-4 h-4 mr-2" />
                                    Download
                                </button>
                                <button
                                    onClick={() => handleDelete(image.id)}
                                    className="flex items-center justify-center px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {images.length === 0 && (
                <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
                    <HardDrive className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No history found. Start processing images!</p>
                </div>
            )}
        </div>
    );
}
