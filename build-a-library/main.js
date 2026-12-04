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

  addRating(rating) {
    this._ratings.push(rating);
  }

  getAverageRating() {
    if (this.ratings.length === 0) {
      return 0;
    }

    const ratingSum = this.ratings.reduce((acc, currentRating) => {
      return acc + currentRating;
    }, 0);

    const ratingCount = this.ratings.length;

    return ratingSum / ratingCount;
  }
}

const newMedia = new Media("Hobbit");
console.log(newMedia.title);
console.log(newMedia.getAverageRating());
newMedia.addRating(5)
newMedia.addRating(2);

console.log(newMedia.getAverageRating());
