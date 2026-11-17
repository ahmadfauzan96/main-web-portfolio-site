/** Return a shuffled copy of any given array. */
export const shuffle = <T>(array: readonly T[]): T[] => {
  const shuffledArray: T[] = [...array];
  // const shuffledArray: T[] = array.slice();

  // * Fisher-Yates / Durstenfeld Shuffle Algorithm (https://en.wikipedia.org/wiki/Fisher–Yates_shuffle)
  // ? while loop (Reverse Fisher-Yates / Durstenfeld Shuffle Algorithm)
  // let i: number = shuffledArray.length - 1;
  // // TODO : While there remain elements to shuffle...
  // while (i > 0) {
  //   // TODO : Pick a remaining element...
  //   const j: number = Math.floor(Math.random() * (i + 1));
  //   // TODO : And swap it with the current element.
  //   [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  //   i--;
  // }
  // return shuffledArray;
  // * Time complexities: O(n)
  // * Additional space: O(1), outside shuffledArray
  // * Total calls of Math.random(): n-1

  // ? for loop (Reverse Fisher-Yates / Durstenfeld Shuffle Algorithm)
  // // TODO : Iterate from the last element down to the second or first element
  // for (let i: number = shuffledArray.length - 1; i > 0; i--) {
  //   // TODO : Pick a random index from 0 to i
  //   const j: number = Math.floor(Math.random() * (i + 1));
  //   // TODO : Swap elements shuffledArray[i] and shuffledArray[j]
  //   [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  // }
  // return shuffledArray;
  // * Time complexities: O(n)
  // * Additional space: O(1), outside shuffledArray
  // * Total calls of Math.random(): n-1

  // ? while loop (Forward Fisher-Yates / Durstenfeld Shuffle Algorithm)
  // let i: number = 0;
  // // TODO : While there remain elements to shuffle...
  // while (i < shuffledArray.length - 1) {
  //   // TODO : Pick a remaining element...
  //   const j: number = i + Math.floor(Math.random() * (shuffledArray.length - i));
  //   // TODO : And swap it with the current element.
  //   [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  //   i++;
  // }
  // return shuffledArray;
  // * Time complexities: O(n)
  // * Additional space: O(1), outside shuffledArray
  // * Total calls of Math.random(): n-1

  // ? for loop (Forward Fisher-Yates / Durstenfeld Shuffle Algorithm)
  // TODO : Iterate from the first or second element up to the last element
  // for (let i: number = 0; i < shuffledArray.length - 1; i++) {
  //   // TODO : Pick a random index from 0 to i
  //   const j = i + Math.floor(Math.random() * (shuffledArray.length - i));
  //   // TODO : Swap elements shuffledArray[i] and shuffledArray[j]
  //   [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  // }
  // return shuffledArray;
  // * Time complexities: O(n)
  // * Additional space: O(1), outside shuffledArray
  // * Total calls of Math.random(): n-1

  // ? for-of loop (Forward Fisher-Yates / Durstenfeld Shuffle Algorithm)
  const reversedArray: T[] = shuffledArray.reverse();
  for (const [index] of reversedArray.entries()) {
    if (index === 0) continue;
    const rand = Math.floor(Math.random() * (index + 1));
    [reversedArray[index], reversedArray[rand]] = [reversedArray[rand], reversedArray[index]];
  }
  return reversedArray;
  // * Time complexities: O(n)
  // * Additional space: O(1), outside shuffledArray
  // * Total calls of Math.random(): n-1

  // ? forEach loop (Forward Fisher-Yates / Durstenfeld Shuffle Algorithm)
  // const reversedArray: T[] = shuffledArray.reverse();
  // reversedArray.forEach((_: T, index: number, arrCopy: T[]) => {
  //   if (index === 0) return;
  //   const rand = Math.floor(Math.random() * (index + 1));
  //   [arrCopy[index], arrCopy[rand]] = [arrCopy[rand], arrCopy[index]];
  // });
  // return reversedArray;
  // * Time complexities: O(n)
  // * Additional space: O(1), outside shuffledArray
  // * Total calls of Math.random(): n-1

  // ? .map<T>() (Forward Fisher-Yates / Durstenfeld Shuffle Algorithm)
  // return shuffledArray.map<T>((_: T, i: number, arrCopy: T[]) => {
  //   const rand: number = i + Math.floor(Math.random() * (arrCopy.length - i));
  //   [arrCopy[rand], arrCopy[i]] = [arrCopy[i], arrCopy[rand]];
  //   return arrCopy[i];
  // });
  // * Time complexities: O(n)
  // * Additional space: O(n), outside shuffledArray
  // * Total calls of Math.random(): n, including one last call that yields that last index itself

  // ? .reduce<T[]>() (Forward Fisher-Yates / Durstenfeld Shuffle Algorithm)
  // return array.reduce<T[]>((newArr: T[], _: T, i: number) => {
  //   const rand: number = i + Math.floor(Math.random() * (newArr.length - i));
  //   [newArr[rand], newArr[i]] = [newArr[i], newArr[rand]];
  //   return newArr;
  // }, shuffledArray);
  // * Time complexities: O(n)
  // * Additional space: O(1), outside shuffledArray as accumulator
  // * Total calls of Math.random(): n, for common arrays

  // * Recursive Shuffle Algorithm
  // if (shuffledArray.length <= 1) return shuffledArray;
  // const rand: number = Math.floor(Math.random() * shuffledArray.length);
  // return [
  //   shuffledArray[rand],
  //   ...shuffle(shuffledArray.filter((_: T, i: number): boolean => i != rand)),
  // ];
  // * Time complexities: O(n²)
  // * Additional space: O(n)
};
