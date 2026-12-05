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
}

const mediaOne = new Media('Atlas Shrugged');
const mediaTwo = new Media('Atomic Habits');

console.log(mediaOne.isCheckedOut);
mediaOne.toggleCheckOutStatus();
console.log(mediaOne.isCheckedOut);
