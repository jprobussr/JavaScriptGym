class Media {
  constructor(title) {
    this._title = title;
    this._isCheckedOut = false;
    this._ratings = [];
  }

  get title() {
    return this._title;
  }

  get isCheckedOut() {
    return this._isCheckedOut;
  }

  get ratings() {
    return this._ratings;
  }

  set isCheckedOut(newStatus) {
    this._isCheckedOut = newStatus;
  }

  toggleCheckOutStatus() {
    this.isCheckedOut = !this.isCheckedOut;
  }

  getAverageRating() {
    if (this.ratings.length === 0) {
      return null;
    }

    const ratingSum = this.ratings.reduce((acc, currentRating) => {
      return acc + currentRating;
    }, 0);

    const ratingCount = this.ratings.length;

    return ratingSum / ratingCount;
  }

  addRating(rating) {
    this.ratings.push(rating);
  }
}

class Book extends Media {
  constructor(author, title, pages) {
    super(title);
    this._author = author;
    this._pages = pages;
  }

  get author() {
    return this._author;
  }

  get pages() {
    return this._pages;
  }
}

class Movie extends Media {
  constructor(director, title, runTime) {
    super(title);
    this._director = director;
    this._runTime = runTime;
  }

  get director() {
    return this._director;
  }

  get runTime() {
    return this._runTime;
  }
}

class CD extends Media {
  constructor(artist, title, songs) {
    super(title);
    this._artist = artist;
    this._songs = songs;
  }

  get artist() {
    return this._artist;
  }

  get songs() {
    return this._songs;
  }
}

const cdOne = new CD('Eagles', 'Hotel California', [
  'Hotel California',
  'New Kid in Town',
  'Life in the Fast Lane',
]);

console.log(cdOne.artist);
console.log(cdOne.title);
console.log(cdOne.isCheckedOut);
console.log(cdOne.ratings);
console.log(cdOne.songs);

cdOne.toggleCheckOutStatus();
console.log(cdOne.isCheckedOut);

cdOne.addRating(5);
cdOne.addRating(4);
cdOne.addRating(3);

console.log(cdOne.ratings);
console.log(cdOne.getAverageRating());