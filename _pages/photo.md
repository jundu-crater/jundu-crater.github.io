---
layout: page
title: Photo
permalink: /photo/
nav: true
nav_order: 7
images:
  lightbox2: true
---

{% assign photos = site.data.photos | sort: "date" | reverse %}
{% assign years = photos | map: "year" | uniq %}
{% for year in years %}
  <h2 class="photo-year">{{ year }}</h2>
  <div class="photo-grid">
    {% assign year_photos = photos | where: "year", year %}
    {% for photo in year_photos %}
      <figure class="photo-thumb">
        <a href="{{ photo.image | relative_url }}" data-lightbox="photos" data-title="{{ photo.date | date: '%B %-d, %Y' }} — {{ photo.location }}">
          <img src="{{ photo.image | relative_url }}" alt="{{ photo.alt }}" loading="lazy">
        </a>
        <figcaption class="photo-caption">
          <time class="photo-date" datetime="{{ photo.date }}">{{ photo.date | date: "%B %-d, %Y" }}</time>
          <span class="photo-location">{{ photo.location }}</span>
        </figcaption>
      </figure>
    {% endfor %}
  </div>
{% endfor %}

<style>
  .photo-year {
    margin: 2rem 0 1rem;
    font-size: 1.5rem;
  }

  .photo-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem 1.25rem;
    margin-bottom: 2rem;
  }

  .photo-thumb {
    margin: 0;
  }

  .photo-thumb a {
    display: block;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border-radius: 8px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  }

  .photo-thumb img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.2s ease;
  }

  .photo-thumb a:hover img {
    transform: scale(1.03);
  }

  .photo-caption {
    margin-top: 0.55rem;
    font-size: 0.82rem;
    line-height: 1.4;
  }

  .photo-date {
    display: block;
    font-weight: 500;
  }

  .photo-location {
    display: block;
    opacity: 0.72;
  }

  @media (max-width: 800px) {
    .photo-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }
  }
</style>
