import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section1Props {
  heading: string;
  content: string;
  images: string[];
  links: Array<{ text: string; href: string }>;
  id: string;
}

const Section1: React.FC<Section1Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <section id={id} className="hero bg-base-100 py-16 md:py-24">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="lg:w-1/2 lg:pr-12">
          <h2 className="text-4xl font-bold text-brand-1">{heading}</h2>
          <p className="py-6 text-brand-2">{content}</p>
          <div className="card-actions justify-start">
            {links.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                className="btn btn-primary btn-sm mr-2"
              >
                {link.text}
              </Link>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 flex flex-wrap justify-center">
          {images.map((image, index) => (
            <div
              key={index}
              className="card shadow-lg m-2 w-full sm:w-1/2 md:w-1/3 lg:w-full"
            >
              <figure>
                <img
                  src={image}
                  alt={`Image ${index + 1}`}
                  className="w-full h-64 object-cover"
                />
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section1;