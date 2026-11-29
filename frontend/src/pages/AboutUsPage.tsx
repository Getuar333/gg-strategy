import React from 'react';
import { FiBookOpen, FiClock, FiTarget } from 'react-icons/fi';
import profilePhoto from '../assets/profile-photo.JPG?url';

const storySections = [
  {
    icon: FiTarget,
    title: 'How It Started',
    text: 'G.G Strategy originated from a personal need for better task management, planning and organization.',
  },
  {
    icon: FiBookOpen,
    title: 'The Idea Behind It',
    text: 'The idea was to build a single environment where everyday responsibilities, notes, meetings and planning could be managed more effectively.',
  },
  {
    icon: FiClock,
    title: 'Why It Exists',
    text: 'The goal is to make organization easier and provide people with a practical tool that supports productivity and better daily planning.',
  },
];

const AboutUsPage: React.FC = () => (
  <div className="feature-page about-us-page px-4 py-7 sm:px-6 lg:px-8">
    <section className="about-us-hero" aria-labelledby="about-story-title">
      <div className="about-us-copy">
        <p className="about-us-eyebrow">G.G Strategy / Our Story</p>
        <h1 id="about-story-title">The Story Behind G.G Strategy</h1>
        <p className="about-us-lead">
          G.G Strategy began as a personal idea — a simple attempt to organize everyday tasks,
          manage time and bring more structure to personal responsibilities.
        </p>
        <p>
          What started as a tool for personal productivity gradually developed into something
          bigger: a digital product designed with the intention of helping other people organize
          their work, manage their responsibilities and approach their goals more strategically.
        </p>
        <a href="#story-details" className="about-us-scroll-link">Discover the story <span aria-hidden="true">↓</span></a>
      </div>
      <figure className="about-us-founder">
        <img src={profilePhoto} alt="Getuar Gashi, founder of G.G GROUP Inc." />
      </figure>
    </section>

    <section id="story-details" className="about-us-story">
      <div className="about-us-story-grid">
        {storySections.map((section) => {
          const Icon = section.icon;
          return (
            <article key={section.title}>
              <Icon aria-hidden="true" />
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </article>
          );
        })}
      </div>
      <div className="about-us-philosophy">
        <article>
          <p>Our Philosophy</p>
          <h2>Technology should solve real problems.</h2>
          <span>
            It should simplify everyday activities and provide meaningful value to its users.
          </span>
        </article>
        <article>
          <p>Our Direction</p>
          <h2>Keep improving what helps people plan.</h2>
          <span>
            Continue developing useful functionality and create a product that supports individuals
            and their productivity needs.
          </span>
        </article>
      </div>
    </section>
  </div>
);

export default AboutUsPage;
