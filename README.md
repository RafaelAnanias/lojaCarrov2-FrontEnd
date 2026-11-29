# Loja de Carros — Frontend (React + Vite) e Guia de Execução

Interface web em **React + Vite** integrada a uma arquitetura de microsserviços em **Java + Spring Boot**, com banco de dados **MySQL**, autenticação **JWT** (BCrypt) e armazenamento local de imagens.

---

## Arquitetura e Portas

| Serviço | Porta | Responsabilidade |
| :--- | :---: | :--- |
| **Frontend (React + Vite)** | `5173` | Interface web, catálogo, agendamentos e painel admin |
| **loja-carro-api** | `8080` | CRUD de veículos, filtros e upload de fotos (pasta `IMG/`) |
| **loja-carro-usuario-api** | `8081` | Cadastro de clientes, login JWT e gestão de usuários |
| **loja-carro-adm-api** *(opcional)* | `8082` | Consulta de logs de auditoria |
| **loja-carro-contabilidade-api** *(opcional)* | `8083` | Resumo contábil |
| **loja-carro-testdrive-api** | `8084` | Agendamento, listagem e cancelamento de test drives |
| **loja-carro-vendas-api** *(opcional)* | `8085` | Registro de vendas |

---

## Pré-requisitos na Máquina

* **Java JDK 17+** e **Maven** (ou IntelliJ IDEA com Maven embutido)
* **MySQL Server 8+**
* **Node.js 18+** (com `npm`)
* **Git**

---

## 1. Banco de Dados (MySQL)
Certifique-se de que o MySQL está rodando e que os bancos configurados nos `application.properties` dos microsserviços existem.

Caso as tabelas já tenham sido criadas anteriormente e precise recriá-las do zero, execute no banco correspondente:

```sql
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS usuarios;
DROP TABLE IF EXISTS carros;
DROP TABLE IF EXISTS test_drives;
DROP TABLE IF EXISTS vendas;
DROP TABLE IF EXISTS log_auditoria;
SET FOREIGN_KEY_CHECKS = 1;

2. Backend (Microsserviços)
Ajuste o usuário/senha do MySQL no application.properties de cada microsserviço, mantendo a mesma chave jwt.secret em todos.

Inicie os projetos (via IntelliJ ou mvn spring-boot:run), respeitando as portas:

Usuários: 8081 (loja-carro-usuario-api) — cria o Admin padrão automaticamente

Carros: 8080 (loja-carro-api)

Test Drive: 8084 (loja-carro-testdrive-api)

(Opcional) Logs: 8082 | Contabilidade: 8083 | Vendas: 8085

3. Frontend (React + Vite)

Na pasta deste projeto (loja-carro-frontend), execute:

npm install

npm run dev

4. Acesso ao Sistema
URL: http://localhost:5173

Admin padrão: admin@lojacarro.com / admin123

Cliente: criar conta normalmente pela tela de Criar Conta.

Rodar os Testes
Backend (Unitários + Integração com H2): dentro de cada microsserviço, execute:

Bash
./mvnw test
Frontend (Vitest): dentro de loja-carro-frontend, execute:

Bash
npm test