export default function AboutUs() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-display font-bold tracking-tight text-gray-900">About KNOCK</h1>
          <div className="w-12 h-1 bg-black mx-auto mt-6" />
        </div>

        <div className="prose prose-lg mx-auto text-gray-600 leading-relaxed space-y-6">
          <p>
            <strong className="text-gray-900 font-display text-xl">KNOCK</strong> was created to transform the blind-box experience.
          </p>
          <p>
            In most online stores, collectors rely only on static images, making it difficult to fully appreciate the design and details of each collectible.
          </p>
          <p>
            This often leads to uncertainty and hesitation before purchase.
          </p>
          <p>
            <strong className="text-gray-900 font-display text-xl">KNOCK</strong> introduces an interactive experience where users can explore collectible dolls in 3D before buying, while still preserving the excitement of the blind-box surprise.
          </p>
          <p className="text-xl font-medium text-gray-900 italic pt-6 border-t border-gray-100">
            We believe collecting should be both exciting and confident.
          </p>
        </div>
      </div>
    </div>
  );
}
