import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section2Props {
  heading: string;
  content: string;
  images: Array<{ src: string; alt: string }>;
  links: Array<{ text: string; href: string }>;
  id: string;
}

const Section2: React.FC<Section2Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <section id={id} className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-1">
              {heading}
            </h2>
            <p className="text-brand-2 text-lg">{content}</p>
            <div className="flex space-x-4">
              {links.map((link, index) => (
                <Link
                  key={index}
                  to={link.href}
                  className="inline-flex items-center px-4 py-2 border border-brand-2 rounded-md text-brand-2 hover:bg-brand-2 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-2"
                >
                  {link.text}
                </Link>
              ))}
            </div>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <div className="grid grid-cols-2 gap-4">
              {images.map((image, index) => (
                <div key={index} className="relative shadow-lg rounded-md">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover rounded-md"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section2;