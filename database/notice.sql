CREATE TABLE notices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  message TEXT,
  teacher_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (teacher_id) REFERENCES users(id)
);