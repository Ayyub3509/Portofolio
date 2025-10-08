"use client";
import React from "react";

export default function Page() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex justify-center py-12 px-2">
            <form className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-3xl space-y-8 border border-gray-200">
                <h2 className="text-xl font-extrabold text-blue-700 border-b pb-2 mb-2">Asal Sekolah</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                            Nama Asal Sekolah<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                            required
                            placeholder="Masukkan nama asal sekolah"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                            Provinsi Asal Sekolah<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                            required
                            placeholder="Masukkan provinsi asal sekolah"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                            Kota/Kabupaten Asal Sekolah<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                            required
                            placeholder="Masukkan kota/kabupaten asal sekolah"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                            Kecamatan Asal Sekolah<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                            required
                            placeholder="Masukkan kecamatan asal sekolah"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Alamat Asal Sekolah<span className="text-red-500">*</span>
                    </label>
                    <textarea
                        className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                        required
                        placeholder="Masukkan alamat asal sekolah"
                        rows={2}
                    ></textarea>
                </div>

                <h2 className="text-xl font-extrabold text-blue-700 border-b pb-2 mb-2">Data Orang Tua/Wali</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Ayah/Wali */}
                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Nama Ayah/Wali<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                                required
                                placeholder="Masukkan nama ayah/wali"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Profesi Ayah/Wali<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                                required
                                placeholder="Masukkan profesi ayah/wali"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                No Whatsapp Ayah/Wali<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                                required
                                placeholder="Masukkan nomor Whatsapp ayah/wali"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Usia Ayah/Wali (Tahun)<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                                required
                                placeholder="Masukkan usia ayah/wali"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Alamat Ayah/Wali<span className="text-red-500">*</span>
                            </label>
                            <textarea
                                className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                                required
                                placeholder="Masukkan alamat ayah/wali"
                                rows={2}
                            ></textarea>
                        </div>
                    </div>
                    {/* Ibu/Wali */}
                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Nama Ibu/Wali<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                                required
                                placeholder="Masukkan nama ibu/wali"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Profesi Ibu/Wali<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                                required
                                placeholder="Masukkan profesi ibu/wali"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                No Whatsapp Ibu/Wali<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                                required
                                placeholder="Masukkan nomor Whatsapp ibu/wali"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Usia Ibu/Wali (Tahun)<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                                required
                                placeholder="Masukkan usia ibu/wali"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Alamat Ibu/Wali<span className="text-red-500">*</span>
                            </label>
                            <textarea
                                className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                                required
                                placeholder="Masukkan alamat ibu/wali"
                                rows={2}
                            ></textarea>
                        </div>
                    </div>
                </div>
                {/* Tombol Submit */}
                <div className="flex justify-center pt-6">
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 transition text-white font-bold py-3 px-16 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
                    >
                        Kirim Data
                    </button>
                </div>
            </form>
        </main>
    );
}
