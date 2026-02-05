import React, { useState, useEffect } from "react";
import axios from "axios";

// 1. Define the TypeScript interface for the image data structure
interface ImageItem {
    id: string;
    author: string;
    width: number;
    height: number;
    url: string;
    download_url: string;
}

const App: React.FC = () => {
    // 2. Use the ImageItem interface to type the state (ImageItem array)
    const [images, setImages] = useState<ImageItem[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Corrected data fetching function
    const getdata = async () => {
        setIsLoading(true);
        setError(null);
        
        try {
            // CORRECTION: Removed query string from the URL and passed parameters 
            // using the 'params' object in the configuration argument.
            const response = await axios.get<ImageItem[]>('https://picsum.photos/v2/list', {
                params: {
                    page: 2,
                    limit: 20 // Increased limit for a larger gallery
                }
            }); 
            
            // Store the fetched data in state
            setImages(response.data);
            setIsLoading(false);

        } catch (err) {
            console.error('Error fetching image data:', err);
            // Type the error state as a string
            if (axios.isAxiosError(err)) {
                 setError(`Failed to fetch images: ${err.message}`);
            } else {
                 setError('Failed to fetch images. Check the console for API errors.');
            }
           
            setIsLoading(false);
        }
    };

    // ⭐️ NEW: Use useEffect to fetch data automatically on component mount
    useEffect(() => {
        // We call the async function here
        getdata(); 
        
        // The empty dependency array [] ensures this effect runs only once after the 
        // initial render, which is the standard behavior for fetching initial data.
    }, []);
    
    return (
        <div className="min-h-screen bg-gray-900 text-white p-6 md:p-10">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-extrabold text-center mb-4 text-purple-400">
                    Picsum Image Gallery (TS)
                </h1>
                {/* Updated description text */}
                <p className="text-center text-gray-400 mb-8">
                    Fetches 20 images from the Picsum API using the correct `params` configuration.
                </p>

                {/* Button and Status Area */}
                <div className="flex justify-center mb-10">
                    {/* The button is modified to still allow manual refresh */}
                    <button
                        onClick={getdata} 
                        disabled={isLoading}
                        className="
                            py-3 px-8 
                            text-lg font-semibold 
                            bg-teal-600 
                            rounded-lg 
                            shadow-xl 
                            hover:bg-teal-700 
                            focus:outline-none 
                            focus:ring-4 
                            focus:ring-teal-500/50 
                            transition duration-200 ease-in-out
                            disabled:opacity-50 disabled:cursor-not-allowed
                            active:scale-[0.98]
                        "
                    >
                        {isLoading ? 'Loading Images...' : 'Refresh Images (Limit 20)'}
                    </button>
                </div>

                {/* Error and Initial Message (Modified to reflect auto-loading) */}
                {error && (
                    <div className="text-center p-4 bg-red-900 border border-red-700 rounded-lg mb-8">
                        <p className="font-bold">Error: {error}</p>
                    </div>
                )}
                
               

                {/* Loading Spinner/Message */}
                {isLoading && images.length === 0 && (
                    <div className="text-center p-8 bg-gray-800 rounded-lg">
                        <p className="text-gray-400 font-bold">Initial Load in Progress...</p>
                        {/* A simple loading indicator */}
                        <div className="mt-4 flex justify-center items-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-400"></div>
                        </div>
                    </div>
                )}


                {/* Image Grid Display */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {images.map((image: ImageItem) => (
                        <div 
                            key={image.id} 
                            className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl transform hover:scale-[1.03] transition duration-300 border border-gray-700"
                        >
                            <img 
                                src={image.download_url} 
                                alt={`Photo by ${image.author}`} 
                                className="w-full h-48 object-cover"
                                // Placeholder if image fails to load
                                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { 
                                    e.currentTarget.src = 'https://placehold.co/600x400/374151/ffffff?text=Image+Load+Error'; 
                                }}
                            />
                            <div className="p-4">
                                <p className="text-sm font-semibold text-purple-300">Author:</p>
                                <p className="text-xl font-bold text-white truncate">{image.author}</p>
                                <a 
                                    href={image.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="text-xs text-teal-400 hover:text-teal-500 transition duration-150 mt-1 block"
                                >
                                    View Source
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default App;