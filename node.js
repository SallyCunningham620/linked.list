/**
 * Represents a single node in the linked list.
 */
class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

/**
 * Represents the full linked list.
 */
class LinkedList {
  constructor() {
    this.headNode = null;
    this._size = 0;
  }

  /**
   * Adds a new node containing value to the end of the list.
   * @param {*} value 
   */
  append(value) {
    const newNode = new Node(value);
    if (!this.headNode) {
      this.headNode = newNode;
    } else {
      let current = this.headNode;
      while (current.nextNode) {
        current = current.nextNode;
      }
      current.nextNode = newNode;
    }
    this._size++;
  }

  /**
   * Adds a new node containing value to the start of the list.
   * @param {*} value 
   */
  prepend(value) {
    const newNode = new Node(value, this.headNode);
    this.headNode = newNode;
    this._size++;
  }

  /**
   * Returns the total number of nodes in the list.
   * @returns {number}
   */
  size() {
    return this._size;
  }

  /**
   * Returns the value of the first node in the list.
   * @returns {*}
   */
  head() {
    return this.headNode ? this.headNode.value : undefined;
  }

  /**
   * Returns the value of the final node in the list.
   * @returns {*}
   */
  tail() {
    if (!this.headNode) return undefined;

    let current = this.headNode;
    while (current.nextNode) {
      current = current.nextNode;
    }
    return current.value;
  }

  /**
   * Returns the value of the node at the given index.
   * @param {number} index 
   * @returns {*}
   */
  at(index) {
    if (index < 0 || index >= this._size) return undefined;

    let current = this.headNode;
    for (let i = 0; i < index; i++) {
      current = current.nextNode;
    }
    return current.value;
  }

  /**
   * Removes the head node from the list and returns its value.
   * @returns {*}
   */
  pop() {
    if (!this.headNode) return undefined;

    const poppedValue = this.headNode.value;
    this.headNode = this.headNode.nextNode;
    this._size--;
    return poppedValue;
  }

  /**
   * Returns true if the passed in value is in the list and otherwise returns false.
   * @param {*} value 
   * @returns {boolean}
   */
  contains(value) {
    let current = this.headNode;
    while (current) {
      if (current.value === value) {
        return true;
      }
      current = current.nextNode;
    }
    return false;
  }

  /**
   * Returns the index of the first node containing the given value.
   * @param {*} value 
   * @returns {string} Index as a string or "-1" if not found.
   */
  findIndex(value) {
    let current = this.headNode;
    let index = 0;
    while (current) {
      if (current.value === value) {
        return index.toString();
      }
      current = current.nextNode;
      index++;
    }
    return "-1";
  }

  /**
   * Represents the LinkedList object as a string.
   * @returns {string} Format: ( value ) -> ( value ) -> null
   */
  toString() {
    let result = '';
    let current = this.headNode;
    while (current) {
      result += `( ${current.value} ) -> `;
      current = current.nextNode;
    }
    result += 'null';
    return result;
  }

  /**
   * Inserts new nodes with the given values at the given index.
   * @param {number} index 
   * @param  {...*} values 
   * @throws {RangeError} If the index is out of bounds.
   */
  insertAt(index, ...values) {
    if (index < 0 || index > this._size) {
      throw new RangeError("Index out of bounds");
    }

    if (index === 0) {
      for (const value of values.reverse()) { // Reverse to maintain order when prepending
        this.prepend(value);
      }
      return;
    }

    let current = this.headNode;
    for (let i = 0; i < index - 1; i++) {
      current = current.nextNode;
    }

    // Insert each new node
    let tempNext = current.nextNode;
    for (const value of values) {
      const newNode = new Node(value);
      current.nextNode = newNode;
      current = newNode;
      this._size++;
    }
    current.nextNode = tempNext;
  }

  /**
   * Removes the node at the given index.
   * @param {number} index 
   * @throws {RangeError} If the index is out of bounds.
   */
  removeAt(index) {
    if (index < 0 || index >= this._size) {
      throw new RangeError("Index out of bounds");
    }

    if (index === 0) {
      this.pop();
      return;
    }

    let current = this.headNode;
    for (let i = 0; i < index - 1; i++) {
      current = current.nextNode;
    }

    current.nextNode = current.nextNode.nextNode;
    this._size--;
  }
}

module.exports = LinkedList;