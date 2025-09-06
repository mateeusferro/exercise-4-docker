ALTER USER 'test'@'%' IDENTIFIED WITH mysql_native_password BY '123456';
FLUSH PRIVILEGES;

CREATE TABLE pessoa(
  id INT AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  hobby VARCHAR(50) NOT NULL,
  PRIMARY KEY(id)
);

INSERT INTO pessoa (nome, hobby) VALUES ('Neymar', 'Poker');
INSERT INTO pessoa (nome, hobby) VALUES ('Cristiano Ronaldo', 'Academia');
INSERT INTO pessoa (nome, hobby) VALUES ('Mbappe', 'Videogame');
INSERT INTO pessoa (nome, hobby) VALUES ('Messi', 'Culinária');
INSERT INTO pessoa (nome, hobby) VALUES ('Haaland', 'Música');
