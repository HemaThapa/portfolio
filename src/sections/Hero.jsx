import React from "react";

const Hero = () => {
  return (
    <section className="w-full max-w-4xl mx-auto">
      <div className="mb-8 py-6">
        <span className=" px-4 py-2 text-sm rounded-full border border-gray-600 text-white bg-gray-800/50">
          <span className="text-2xl">👋 </span> Hello
        </span>
      </div>

      <div className="space-y-4 mb-8">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
          I'm <span className="text-white">John Anderson,</span>
        </h1>
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-300">
          Based in Los Angeles, CA.
        </h2>
      </div>

      <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mb-12">
        I specialize in creating clean, user-friendly digital experiences by
        blending creativity with functionality. With a strong background in
        interactive design, I focus on crafting designs that not only look great
        but also provide smooth and engaging user interactions, helping ideas
        come to life seamlessly.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-xl border border-gray-700 bg-gray-800/30 text-center hover:border-gray-500 transition-colors">
          <div className="text-3xl font-bold text-white mb-2">24+</div>
          <div className="text-sm text-gray-400">Completed Projects</div>
        </div>
        <div className="p-6 rounded-xl border border-gray-700 bg-gray-800/30 text-center hover:border-gray-500 transition-colors">
          <div className="text-3xl font-bold text-white mb-2">1+</div>
          <div className="text-sm text-gray-400">Years of Experience</div>
        </div>
        <div className="p-6 rounded-xl border border-gray-700 bg-gray-800/30 text-center hover:border-gray-500 transition-colors">
          <div className="text-3xl font-bold text-white mb-2">26+</div>
          <div className="text-sm text-gray-400">Happy Clients</div>
        </div>
        <div className="p-6 rounded-xl border border-gray-700 bg-gray-800/30 text-center hover:border-gray-500 transition-colors">
          <div className="text-3xl font-bold text-white mb-2">1+</div>
          <div className="text-sm text-gray-400">Awards Received</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
