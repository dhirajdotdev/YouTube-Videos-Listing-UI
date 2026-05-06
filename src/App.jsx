import { useEffect, useState } from "react";

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchVideos = async () => {
      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/youtube/videos",
          {
            signal: controller.signal,
          },
        );

        const result = await response.json();

        setVideos(result.data.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();

    return () => controller.abort();
  }, []);

  const formatViews = (views) => {
    return Intl.NumberFormat("en", {
      notation: "compact",
    }).format(views);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <h1 className="text-white text-4xl font-bold animate-pulse">
          Loading Videos
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-5xl font-black mb-10">YouTube Videos</h1>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {videos.map((video, index) => {
            const item = video.items;

            return (
              <div
                key={index}
                className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-zinc-700 transition duration-300"
              >
                <div className="relative">
                  <img
                    src={item.snippet.thumbnails.high.url}
                    alt={item.snippet.title}
                    className="w-full h-60 object-cover"
                  />

                  <div className="absolute bottom-4 right-4 bg-black/80 text-sm px-3 py-1 rounded-lg">
                    {item.contentDetails.duration
                      .replace("PT", "")
                      .replace("H", "h ")
                      .replace("M", "m ")
                      .replace("S", "s")}
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-bold leading-snug mb-3 line-clamp-2">
                    {item.snippet.title}
                  </h2>

                  <p className="text-zinc-400 text-sm mb-5 line-clamp-3 leading-relaxed">
                    {item.snippet.description}
                  </p>

                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="font-semibold">
                        {item.snippet.channelTitle}
                      </p>

                      <p className="text-sm text-zinc-500">
                        {new Date(
                          item.snippet.publishedAt,
                        ).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm text-zinc-300">
                        {formatViews(item.statistics.viewCount)} views
                      </p>

                      <p className="text-sm text-zinc-500">
                        {item.statistics.likeCount} likes
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {item.snippet.tags?.slice(0, 4).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="bg-zinc-800 text-zinc-300 text-xs px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`https://youtube.com/watch?v=${item.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-center bg-white text-black py-3 rounded-2xl font-semibold hover:bg-zinc-200 transition"
                  >
                    Watch Video
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
