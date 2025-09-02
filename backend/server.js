const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Verilerimiz yine burada başlıyor.
let todos = [
    { id: 1, text: 'Full-Stack uygulamasını bitir', completed: false }
];

// --- BU KISIMLAR AYNI ---
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const newTodo = {
    id: Date.now(),
    text: req.body.text,
    completed: false // Her yeni görev başlangıçta tamamlanmamıştır.
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// --- YENİ BÖLÜM: Bir görevi güncelleme (tamamlandı olarak işaretleme) ---
// Frontend'den '/api/todos/123' gibi bir adrese PUT isteği geldiğinde çalışır.
app.put('/api/todos/:id', (req, res) => {
  // Gelen isteğin adresindeki id'yi alıyoruz. (örn: 123)
  const idToUpdate = parseInt(req.params.id);
  
  // 'todos' dizisinde bu id'ye sahip olan görevi buluyoruz.
  const todoToUpdate = todos.find(todo => todo.id === idToUpdate);
  
  if (todoToUpdate) {
    // Eğer görev bulunduysa, 'completed' değerini tersine çeviriyoruz.
    // Yani false ise true, true ise false yapıyoruz.
    todoToUpdate.completed = !todoToUpdate.completed;
    res.json(todoToUpdate); // Güncellenmiş görevi frontend'e geri gönderiyoruz.
  } else {
    // Görev bulunamadıysa 404 hatası gönderiyoruz.
    res.status(404).json({ message: 'Görev bulunamadı' });
  }
});

// --- YENİ BÖLÜM: Bir görevi silme ---
// Frontend'den '/api/todos/123' gibi bir adrese DELETE isteği geldiğinde çalışır.
app.delete('/api/todos/:id', (req, res) => {
  // Gelen isteğin adresindeki id'yi alıyoruz.
  const idToDelete = parseInt(req.params.id);
  
  // 'todos' dizisini, silinecek id'ye sahip OLMAYAN elemanlarla yeniden oluşturuyoruz.
  // Bu, effectively o elemanı diziden siler.
  todos = todos.filter(todo => todo.id !== idToDelete);
  
  // Başarılı olduğuna dair bir mesaj gönderiyoruz.
  res.json({ message: 'Görev başarıyla silindi' });
});


// Sunucuyu yine aynı portta dinlemeye başlıyoruz.
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Güçlendirilmiş Backend sunucusu http://localhost:${PORT} adresinde çalışıyor.`);
});