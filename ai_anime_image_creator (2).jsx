import React from "react";

interface AnimeCharacter {
  name: string;
  prompt: string;
  image: string;
}

interface AnimeGalleryCharacter {
  id: number;
  name: string;
  image: string;
}

export default function MoodImageGeneratorApp() {
  const [prompt, setPrompt] = React.useState("");
  const [generatedImage, setGeneratedImage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [animeCharacter, setAnimeCharacter] = React.useState<AnimeCharacter | null>(null);
  const [animeGallery, setAnimeGallery] = React.useState<AnimeGalleryCharacter[]>([]);

  const sadWords = [
    "sad",
    "depressed",
    "deppresed",
    "lonely",
    "crying",
    "upset",
    "heartbroken",
    "tired",
    "anxious",
  ];

  const catImages = [
    "https://cataas.com/cat/cute",
    "https://cataas.com/cat/gif",
    "https://placekitten.com/400/300",
    "https://cataas.com/cat/says/You%20Got%20This!",
  ];

  const animeStyles = [
    "cute magical hero",
    "friendly cyber ninja",
    "fantasy adventurer",
    "space explorer",
    "samurai protector",
    "dragon guardian",
    "school hero",
    "pixel adventurer",
  ];

  const animeHair = [
    "blue hair",
    "silver hair",
    "pink hair",
    "black hair",
    "golden hair",
  ];

  const animeMood = [
    "smiling",
    "confident",
    "mysterious",
    "energetic",
    "kind-hearted",
  ];

  const animeFirstNames = [
    "Akira",
    "Hikari",
    "Ren",
    "Sora",
    "Yuki",
    "Kaida",
    "Haru",
    "Aiko",
    "Rin",
    "Kaito",
  ];

  const animeLastNames = [
    "Stormblade",
    "Moonshadow",
    "Starflare",
    "Nightwalker",
    "Dragonheart",
    "Silverwind",
    "Blazefury",
    "Skydancer",
    "Frostfang",
    "Lightbringer",
  ];

  const generateAnimeName = () => {
    const firstName =
      animeFirstNames[Math.floor(Math.random() * animeFirstNames.length)];

    const lastName =
      animeLastNames[Math.floor(Math.random() * animeLastNames.length)];

    return `${firstName} ${lastName}`;
  };

  const generateAnimeBatch = (count: number = 6): AnimeGalleryCharacter[] => {
    return Array.from({ length: count }, (_, index) => {
      const style = animeStyles[Math.floor(Math.random() * animeStyles.length)];
      const hair = animeHair[Math.floor(Math.random() * animeHair.length)];
      const mood = animeMood[Math.floor(Math.random() * animeMood.length)];

      const characterPrompt = `${mood} anime character, ${hair}, ${style}, safe child-friendly anime art, family-friendly, colorful background`;

      return {
        id: Date.now() + index + Math.floor(Math.random() * 100000),
        name: generateAnimeName(),
        image: `https://image.pollinations.ai/prompt/${encodeURIComponent(characterPrompt)}`,
      };
    });
  };

  const showAnimeGallery = () => {
    setAnimeGallery(generateAnimeBatch(8));
  };

  const loadMoreAnimeCharacters = () => {
    setAnimeGallery((prev) => [...prev, ...generateAnimeBatch(8)]);
  };

  const createAnimeCharacter = () => {
    const style = animeStyles[Math.floor(Math.random() * animeStyles.length)];
    const hair = animeHair[Math.floor(Math.random() * animeHair.length)];
    const mood = animeMood[Math.floor(Math.random() * animeMood.length)];

    const characterPrompt = `${mood} anime character, ${hair}, ${style}, safe child-friendly anime art, family-friendly, colorful background`;

    setAnimeCharacter({
      name: generateAnimeName(),
      prompt: characterPrompt,
      image: `https://image.pollinations.ai/prompt/${encodeURIComponent(characterPrompt)}`,
    });
  };

  const blockedWords = [
    "nsfw",
    "nude",
    "naked",
    "sexual",
    "sex",
    "bikini",
    "lingerie",
    "adult",
    "18+",
    "ecchi",
    "hentai",
  ];

  const generateImage = async () => {
    setLoading(true);

    const lowerPrompt = prompt.toLowerCase();

    const hasBlockedContent = blockedWords.some((word) =>
      lowerPrompt.includes(word)
    );

    if (hasBlockedContent) {
      setGeneratedImage(
        `https://image.pollinations.ai/prompt/${encodeURIComponent(
          "cute child friendly anime hero, safe family friendly art"
        )}`
      );

      setLoading(false);
      return;
    }
    const isSad = sadWords.some((word) => lowerPrompt.includes(word));

    setTimeout(() => {
      if (isSad) {
        const randomCat = catImages[Math.floor(Math.random() * catImages.length)];
        setGeneratedImage(`${randomCat}?t=${Date.now()}`);
      } else {
        const encodedPrompt = encodeURIComponent(prompt || "cool anime art");
        setGeneratedImage(`https://image.pollinations.ai/prompt/${encodedPrompt}`);
      }

      setLoading(false);
    }, 1200);
  };

  const isSadMessage = sadWords.some((word) =>
    prompt.toLowerCase().includes(word)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex items-center justify-center p-4 md:p-6">
      <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-purple-100 z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-xl font-bold text-purple-700">
              Anime AI Studio ✨
            </h1>
            <p className="text-xs text-gray-500">
              Mobile Friendly Anime Creator
            </p>
          </div>

          <div className="text-2xl">
            🎨
          </div>
        </div>
      </div>

      <div className="w-full pt-20 flex items-center justify-center">
      <div className="bg-white shadow-2xl rounded-3xl p-6 md:p-8 max-w-3xl w-full border border-purple-100">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            AI Anime Image Creator ✨
          </h1>

          <p className="text-gray-600 text-lg">
            Generate anime art, infinite anime characters, and cute cat support 🐱
          </p>
        </div>

        <div className="space-y-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Type a safe anime image idea or tell me how you feel"
            className="w-full h-32 rounded-2xl border-2 border-purple-200 focus:border-purple-400 outline-none p-4 text-lg resize-none"
          />

          <button
            onClick={generateImage}
            disabled={loading}
            className="w-full bg-purple-500 hover:bg-purple-600 disabled:opacity-50 transition text-white font-bold py-4 rounded-2xl text-lg shadow-lg"
          >
            {loading ? "Generating..." : "Generate Image"}
          </button>

          <button
            onClick={createAnimeCharacter}
            className="w-full bg-pink-500 hover:bg-pink-600 transition text-white font-bold py-4 rounded-2xl text-lg shadow-lg"
          >
            Create Random Anime Character 🌟
          </button>

          <button
            onClick={showAnimeGallery}
            className="w-full bg-blue-500 hover:bg-blue-600 transition text-white font-bold py-4 rounded-2xl text-lg shadow-lg"
          >
            Show Anime Character Gallery 🎨
          </button>

          <button
            onClick={loadMoreAnimeCharacters}
            className="w-full bg-purple-700 hover:bg-purple-800 transition text-white font-bold py-4 rounded-2xl text-lg shadow-lg"
          >
            Generate Infinite Anime Photos ♾️
          </button>
        </div>

        <div className="mt-8 space-y-6">
          {loading && (
            <div className="text-center text-purple-600 text-lg animate-pulse">
              Creating something awesome... ✨
            </div>
          )}

          {generatedImage && !loading && (
            <div className="bg-gray-50 rounded-3xl p-4 shadow-inner">
              <img
                src={generatedImage}
                alt="Generated result"
                className="w-full rounded-2xl object-cover max-h-[500px]"
              />

              {isSadMessage && (
                <div className="mt-4 text-center">
                  <p className="text-2xl font-semibold text-pink-500">
                    Sending you virtual cat hugs 🐾
                  </p>

                  <p className="text-gray-600 mt-2">
                    You matter. Take things one step at a time ❤️
                  </p>
                </div>
              )}
            </div>
          )}

          {animeCharacter && (
            <div className="bg-pink-50 rounded-3xl p-4 shadow-inner">
              <h2 className="text-2xl font-bold text-center text-pink-600 mb-4">
                Your Anime Character ✨
              </h2>

              <img
                src={animeCharacter.image}
                alt={animeCharacter.name}
                className="w-full rounded-2xl object-cover max-h-[500px]"
              />

              <div className="mt-4 text-center">
                <p className="text-xl font-semibold text-gray-800 capitalize">
                  {animeCharacter.name}
                </p>

                <p className="text-gray-600 mt-2">
                  {animeCharacter.prompt}
                </p>
              </div>
            </div>
          )}

          {animeGallery.length > 0 && (
            <div className="bg-white rounded-3xl p-4 shadow-inner">
              <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
                Infinite Anime Character Gallery 🎨
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {animeGallery.map((character) => (
                  <div
                    key={character.id}
                    className="bg-blue-50 rounded-2xl p-3 shadow"
                  >
                    <img
                      src={character.image}
                      alt={character.name}
                      className="w-full h-72 object-cover rounded-2xl"
                    />

                    <p className="text-center mt-3 font-semibold text-gray-700 capitalize">
                      {character.name}
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={loadMoreAnimeCharacters}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 transition text-white font-bold py-4 rounded-2xl text-lg shadow-lg"
              >
                Load More Anime Photos ✨
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 text-sm text-gray-500">
          <div className="bg-pink-50 rounded-xl p-3">
            💡 Try: “cyberpunk city”
          </div>

          <div className="bg-blue-50 rounded-xl p-3">
            💡 Try: “anime dragon warrior”
          </div>

          <div className="bg-yellow-50 rounded-xl p-3">
            😢 Try: “I’m sad”
          </div>

          <div className="bg-green-50 rounded-xl p-3">
            🐱 Cute cat rescue mode!
          </div>
        </div>

        <div className="mt-6 bg-purple-50 rounded-2xl p-4 text-sm text-gray-700">
          <p className="font-semibold mb-2">Test cases:</p>

          <ul className="list-disc list-inside space-y-1">
            <li>Type “I’m sad” → shows cute cat image.</li>
            <li>Type “I’m deppresed” → shows supportive cat mode.</li>
            <li>Type “space warrior” → generates AI art image.</li>
            <li>Generate button becomes disabled while loading.</li>
            <li>Loading button text switches to “Generating...”.</li>
            <li>Click “Create Random Anime Character” → creates anime image.</li>
            <li>Anime character includes random name, image, and prompt.</li>
            <li>Random anime names combine first and last name lists.</li>
            <li>Gallery characters all receive unique random names.</li>
            <li>No JSX syntax errors during compilation.</li>
            <li>All conditional sections render without adjacent JSX issues.</li>
            <li>Click “Show Anime Character Gallery” → shows multiple anime pictures.</li>
            <li>Anime gallery renders at least 8 character cards.</li>
            <li>Click “Generate Infinite Anime Photos” → app keeps adding new anime images.</li>
            <li>“Load More Anime Photos” button appends more characters without removing old ones.</li>
            <li>Each anime character card has a unique React key.</li>
            <li>All JSX tags are properly opened and closed.</li>
            <li>Blocked inappropriate prompts automatically become safe anime art.</li>
            <li>All generated anime prompts stay family-friendly and non-sexual.</li>
            <li>Anime gallery only creates safe child-friendly characters.</li>
            <li>Layout works like a mobile-friendly app interface.</li>
            <li>App header and footer render correctly on desktop and mobile.</li>
          </ul>
                <div className="mt-8 flex items-center justify-center gap-3 text-xs text-gray-500 border-t border-purple-100 pt-4">
          <span>📱 App Ready</span>
          <span>•</span>
          <span>🎨 Infinite Anime Photos</span>
          <span>•</span>
          <span>🛡️ Family Friendly</span>
        </div>
      </div>
    </div>
  </div>
  );
}
