export class Character {
  constructor(data) {
    this.name = data.name;
    this.height = data.height; // in cm
    this.mass = data.mass; // in kg
    this.birthYear = data.birth_year;
    this.created = data.created;
    this.films = data.films || [];
    this.url = data.url;
    this.id = this._extractId(data.url);
  }

  _extractId(url) {
    if (!url) return null;
    const parts = url.split('/').filter(Boolean);
    return parts[parts.length - 1];
  }

  get heightInMeters() {
    if (this.height === 'unknown') return 'unknown';
    const h = parseFloat(this.height);
    return isNaN(h) ? this.height : (h / 100).toFixed(2);
  }

  get formattedCreatedDate() {
    if (!this.created) return 'N/A';
    const date = new Date(this.created);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }

  get movieCount() {
    return this.films.length;
  }
}
