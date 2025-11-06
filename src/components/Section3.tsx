import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section3Props {
  heading: string;
  content: string;
  images: Array<{ src: string; alt: string }>;
  links: Array<{ text: string; href: string }>;
  id: string;
}

const Section3: React.FC<Section3Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <section className="hero bg-base-100 py-20">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="lg:w-1/2">
          <h2 className="text-4xl font-bold text-brand-1">{heading}</h2>
          <p className="py-6 text-brand-2">{content}</p>
          <div className="card-actions">
            {links.map((link, index) => (
              <Link key={index} to={link.href} className="btn btn-primary">
                {link.text}
              </Link>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2">
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-auto rounded-lg"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section3;