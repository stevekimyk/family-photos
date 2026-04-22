'use client';

import { useEffect, useState } from 'react';

function PhotoCard({ filename }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gray-100 shadow-md hover:shadow-xl transition-shadow duration-300">
      <div className="aspect-square overflow-hidden">
        <img
          src={`/api/photos/${encodeURIComponent(filename)}`}
          alt={filename}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
        <p className="text-white text-xs truncate">{filename}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch('/api/photos')
      .then((r) => r.json())
      .then(setPhotos);
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">우리 가족 앨범</h1>
        <p className="mt-2 text-gray-500 text-sm sm:text-base">소중한 순간들을 담았습니다</p>
      </header>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-5">
          {photos.map((filename) => (
            <PhotoCard key={filename} filename={filename} />
          ))}
        </div>
      </div>

      <footer className="mt-14 text-center text-xs text-gray-400">
        {photos.length}장의 사진
      </footer>
    </main>
  );
}
