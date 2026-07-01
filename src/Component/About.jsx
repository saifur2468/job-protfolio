
import React from 'react';
import img from '../assets/20240504005619_IMG_9625.JPG'
const About = () => {
  return (
    <div>
      <section id="about" className="py-20 bg-base-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-primary">About Me</h2>
          <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
            Get to know who I am, my journey into programming, and what
            inspires me to keep learning and building.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div>
            <img
              src={img}
              alt="About Me"
              className="rounded-3xl shadow-xl w-full h-[650px] object-cover"
            />
          </div>

          {/* Right Side */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold">
              Hi, I'm <span className="text-primary">Saifur Rahman</span> 
            </h3>

            <p className="text-gray-600 leading-8">
              My programming journey began with a simple curiosity about how
              websites work. That curiosity quickly turned into a passion, and
              since then I've been continuously learning modern web
              technologies. Starting with HTML, CSS, and JavaScript, I gradually
              moved into React, Node.js, Express.js, and MongoDB to build
              complete full-stack applications.
            </p>

            <p className="text-gray-600 leading-8">
              I enjoy solving real-world problems through clean, scalable, and
              user-friendly web applications. Writing maintainable code,
              learning new technologies, and collaborating with others are the
              parts of development I enjoy the most. Every project is an
              opportunity to improve both my technical and problem-solving
              skills.
            </p>

            <p className="text-gray-600 leading-8">
              Beyond programming, I enjoy exploring new technologies, reading
              tech articles, watching educational content, and spending quality
              time with friends and family. I believe continuous learning,
              consistency, and curiosity are the keys to becoming a better
              developer every day.
            </p>

            {/* Small Info Cards */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-2xl border border-base-300 bg-base-200">
                <h4 className="font-bold text-lg"> Passion</h4>
                <p className="text-sm text-gray-500 mt-1">
                  Full Stack Web Development
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-base-300 bg-base-200">
                <h4 className="font-bold text-lg">Focus</h4>
                <p className="text-sm text-gray-500 mt-1">
                  React, Node.js , Nextjs,Typescript,Prisma
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-base-300 bg-base-200">
                <h4 className="font-bold text-lg"> Learning</h4>
                <p className="text-sm text-gray-500 mt-1">
                  Always exploring modern technologies
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-base-300 bg-base-200">
                <h4 className="font-bold text-lg"> Goal</h4>
                <p className="text-sm text-gray-500 mt-1">
                  Build impactful and scalable products
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};

export default About;