import { Link } from 'react-router-dom';
import { Upload, History, Image as ImageIcon } from 'lucide-react';

export default function Dashboard() {
    return (
        <div className="space-y-8">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-gray-900">Image Processing Made Simple</h1>
                <p className="text-xl text-gray-600">Resize, reduce, and optimize your images in seconds.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-12">
                <Link to="/upload" className="group">
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100 h-full flex flex-col items-center text-center group-hover:-translate-y-1">
                        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <Upload className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-gray-800">New Operation</h3>
                        <p className="text-gray-600">Upload an image to resize, compress, or both.</p>
                    </div>
                </Link>

                <Link to="/history" className="group">
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100 h-full flex flex-col items-center text-center group-hover:-translate-y-1">
                        <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            <History className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-gray-800">History</h3>
                        <p className="text-gray-600">View and download your previously processed images.</p>
                    </div>
                </Link>

                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 h-full flex flex-col items-center text-center opacity-75">
                    <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 text-purple-600">
                        <ImageIcon className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-800">More Features</h3>
                    <p className="text-gray-600">Coming soon: Format conversion, filters, and more.</p>
                </div>
            </div>
        </div>
    );
}
