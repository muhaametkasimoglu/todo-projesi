import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');

  // Bu kısım aynı: Başlangıçta verileri al
  useEffect(() => {
    axios.get('http://localhost:5000/api/todos')
      .then(response => {
        setTodos(response.data);
      });
  }, []);

  // Bu kısım aynı: Yeni görev ekle
  const addTodo = (event) => {
    event.preventDefault();
    if (text.trim() === '') return;
    axios.post('http://localhost:5000/api/todos', { text: text })
      .then(response => {
        setTodos([...todos, response.data]);
        setText('');
      });
  };

  // YENİ FONKSİYON: toggleTodo
  // Bir görevin tamamlanma durumunu değiştirmek için.
  const toggleTodo = (id) => {
    // Backend'e ilgili id'ye bir PUT isteği gönderiyoruz.
    axios.put(`http://localhost:5000/api/todos/${id}`)
      .then(response => {
        // Backend'den gelen güncellenmiş görevi (response.data) alıp,
        // 'todos' listemizdeki eski haliyle değiştiriyoruz.
        setTodos(todos.map(todo =>
          todo.id === id ? response.data : todo
        ));
      });
  };

  // YENİ FONKSİYON: deleteTodo
  // Bir görevi silmek için.
  const deleteTodo = (id) => {
    // Backend'e ilgili id'ye bir DELETE isteği gönderiyoruz.
    axios.delete(`http://localhost:5000/api/todos/${id}`)
      .then(() => {
        // İstek başarılı olursa, sildiğimiz görevi 'todos' listesinden
        // filtreleyerek çıkarıyoruz.
        setTodos(todos.filter(todo => todo.id !== id));
      });
  };


  return (
    <div>
      <h1>Full-Stack Yapılacaklar Listesi</h1>
      
      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Yeni bir görev yazın..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button type="submit">Ekle</button>
      </form>
      
      <ul>
        {todos.map(todo => (
          // 'key' her zaman en dıştaki elemana verilir.
          <li key={todo.id}>
            <span 
              // 'completed' true ise üzeri çizili, değilse normal stil uygula.
              style={{ textDecoration: todo.completed ? 'line-through' : 'none', cursor: 'pointer' }}
              // Bu yazıya tıklandığında 'toggleTodo' fonksiyonunu çalıştır.
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </span>
            <button 
              // Bu butona tıklandığında 'deleteTodo' fonksiyonunu çalıştır.
              onClick={() => deleteTodo(todo.id)}
            >
              Sil
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;