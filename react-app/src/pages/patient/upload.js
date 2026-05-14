import React, { useState, useRef } from 'react';
import axios from 'axios';
import API_BASE_URL from "../../api-config";
import fileUploadImg from '../../assets/fileUpload.png';

function Upload() {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const inputRef = useRef(null);

    const getUser = () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            return user?.id || null;
        } catch {
            return null;
        }
    };

    const onFormSubmit = (e) => {
        e.preventDefault();
        if (!file) return;

        const userId = getUser();
        if (!userId) {
            setError('You must be logged in to upload a profile photo.');
            return;
        }

        setUploading(true);
        setError('');
        const formData = new FormData();
        formData.append('profileImg', file);
        const config = {
            headers: {
                'content-type': 'multipart/form-data'
            }
        };
        axios.put(`${API_BASE_URL}/users/user-profile/${userId}`, formData, config)
            .then(() => {
                setSuccess(true);
                setUploading(false);
            })
            .catch((err) => {
                setUploading(false);
                const msg = err.response?.data?.message || 'Upload failed. Please try again.';
                setError(msg);
                console.error(err);
            });
    };

    const onChange = (e) => {
        const img = e.target.files[0];
        if (img) {
            setFile(img);
            setPreview(URL.createObjectURL(img));
            setSuccess(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const img = e.dataTransfer.files[0];
        if (img && img.type.startsWith('image/')) {
            setFile(img);
            setPreview(URL.createObjectURL(img));
            setSuccess(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-6">
            <div className="w-full max-w-lg">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-black text-slate-900 mb-2">Upload Profile Photo</h1>
                    <p className="text-slate-500 text-sm font-medium">Choose an image to update your profile picture</p>
                </div>

                <form onSubmit={onFormSubmit} className="space-y-6">
                    {/* Drop Zone */}
                    <div
                        onClick={() => inputRef.current?.click()}
                        onDrop={handleDrop}
                        onDragOver={(e) => e.preventDefault()}
                        className="relative cursor-pointer group border-2 border-dashed border-slate-200 hover:border-sky-400 rounded-3xl p-10 transition-all duration-300 bg-white hover:bg-sky-50/30"
                    >
                        <input
                            ref={inputRef}
                            type="file"
                            name="profileImg"
                            accept="image/*"
                            onChange={onChange}
                            className="hidden"
                        />

                        {preview ? (
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-32 h-32 rounded-[2rem] overflow-hidden shadow-xl border-4 border-white">
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                </div>
                                <div className="text-center">
                                    <p className="text-slate-900 font-bold text-sm">{file.name}</p>
                                    <p className="text-slate-400 text-xs mt-1">{(file.size / 1024).toFixed(1)} KB</p>
                                </div>
                                <p className="text-sky-500 text-xs font-bold">Click to change</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-20 h-20 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <img src={fileUploadImg} alt="Upload" className="w-12 h-12 opacity-60" />
                                </div>
                                <div className="text-center">
                                    <p className="text-slate-700 font-bold text-sm">
                                        Drop your image here, or <span className="text-sky-500">browse</span>
                                    </p>
                                    <p className="text-slate-400 text-xs mt-1">Supports JPG, PNG, WEBP</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Upload Button */}
                    <button
                        type="submit"
                        disabled={!file || uploading}
                        className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 ${
                            !file
                                ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
                                : uploading
                                ? 'bg-slate-200 text-slate-400 cursor-wait'
                                : 'bg-slate-900 text-white hover:bg-black shadow-xl shadow-slate-200 hover:-translate-y-0.5'
                        }`}
                    >
                        {uploading ? (
                            <>
                                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Uploading...
                            </>
                        ) : (
                            <>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                </svg>
                                Upload Photo
                            </>
                        )}
                    </button>

                    {/* Success Message */}
                    {success && (
                        <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <p className="text-emerald-700 font-bold text-sm">Profile photo updated successfully!</p>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-2xl">
                            <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </div>
                            <p className="text-red-700 font-bold text-sm">{error}</p>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
}

export default Upload;
