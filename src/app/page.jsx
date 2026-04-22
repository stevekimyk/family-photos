const photos = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1511895426328-dc8714191011?w=600",
    alt: "가족 여행",
    date: "2024년 여름",
    location: "제주도",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600",
    alt: "생일 파티",
    date: "2024년 3월",
    location: "서울",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=600",
    alt: "크리스마스",
    date: "2023년 12월",
    location: "집",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=600",
    alt: "봄 나들이",
    date: "2024년 4월",
    location: "경주",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=600",
    alt: "가을 단풍",
    date: "2023년 10월",
    location: "설악산",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600",
    alt: "바다 여행",
    date: "2023년 8월",
    location: "부산",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600",
    alt: "겨울 눈사람",
    date: "2024년 1월",
    location: "강원도",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600",
    alt: "입학식",
    date: "2024년 3월",
    location: "학교",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600",
    alt: "케이크 파티",
    date: "2023년 7월",
    location: "집",
  },
];

function PhotoCard({ photo }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gray-100 shadow-md hover:shadow-xl transition-shadow duration-300">
      <div className="aspect-square overflow-hidden">
        <img
          src={photo.src}
          alt={photo.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <p className="text-white font-semibold text-sm leading-tight">{photo.alt}</p>
        <p className="text-white/80 text-xs mt-1">
          {photo.date} &middot; {photo.location}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">우리 가족 앨범</h1>
        <p className="mt-2 text-gray-500 text-sm sm:text-base">소중한 순간들을 담았습니다</p>
      </header>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-5">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      </div>

      <footer className="mt-14 text-center text-xs text-gray-400">
        {photos.length}장의 사진
      </footer>
    </main>
  );
}
