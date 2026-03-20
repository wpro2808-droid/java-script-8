let books = [
  { id: 1, title: 'JavaScript для начинающих', pages: 300, genre: 'programming', rating: 4.5 },
  { id: 2, title: 'Властелин колец', pages: 1200, genre: 'fantasy', rating: 4.9 },
  { id: 3, title: 'CSS Глубокое погружение', pages: 500, genre: 'programming', rating: 4.3 },
  { id: 4, title: 'Гарри Поттер', pages: 800, genre: 'fantasy', rating: 4.8 },
  { id: 5, title: 'Алгоритмы на JavaScript', pages: 600, genre: 'programming', rating: 4.7 }
];
let resultBooks = books
  .filter(book => book.genre === "programming")
  .sort((a, b) => a.pages - b.pages)
  .map(book => ({
    id: `Id - ${book.id}`,
    info: `Книга ${book.title} имеет ${book.pages} страниц и рейтинг ${book.rating}`
  }));

console.log(resultBooks);




let clothes = [
  { id: 1, name: 'Футболка', price: 20, size: 'M', color: 'white' },
  { id: 2, name: 'Куртка', price: 150, size: 'L', color: 'black' },
  { id: 3, name: 'Штаны', price: 60, size: 'S', color: 'gray' },
  { id: 4, name: 'Кроссовки', price: 120, size: 'M', color: 'white' },
  { id: 5, name: 'Шапка', price: 15, size: 'S', color: 'black' }
];
let resultClothes = clothes
  .filter(item => item.color === "white")
  .sort((a, b) => b.price - a.price)
  .map(item => ({
    id: item.id,
    description: `Товар: ${item.name}, Цена: $${item.price}`,
    short: `${item.color}-${item.size}`
  }));

console.log(resultClothes);



let students = [
  { id: 1, name: 'Ali', group: 'A', scores: [80, 75, 90], active: true },
  { id: 2, name: 'Vali', group: 'B', scores: [60, 65, 70], active: false },
  { id: 3, name: 'Sami', group: 'A', scores: [90, 95, 100], active: true },
  { id: 4, name: 'Lola', group: 'B', scores: [85, 80, 75], active: true },
  { id: 5, name: 'Nodir', group: 'C', scores: [40, 55, 60], active: false }
];

let resultStudents = students.map(student => {
  let sum = student.scores.reduce((acc, num) => acc + num, 0);
  let avg = sum / student.scores.length;

  return {
    name: student.name,
    average: Number(avg.toFixed(1))
  };
});

console.log(resultStudents);