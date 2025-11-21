import { pool } from "./db.js"

async function createDummyData() {
    try{
        await pool.query(`DROP TABLE IF EXISTS students CASCADE`)
        await pool.query(`
            CREATE TABLE IF NOT EXISTS students (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                gender VARCHAR(10) NOT NULL
            );
        `)
        console.log("sukses membuat tabel students")

        await pool.query(`DROP TABLE IF EXISTS subjects CASCADE`)
        await pool.query(`
            CREATE TABLE IF NOT EXISTS subjects (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL
            )
        `)
        console.log("sukses membuat tabel subjects")

        await pool.query(`DROP TABLE IF EXISTS student_scores CASCADE`)
        await pool.query(`
            CREATE TABLE IF NOT EXISTS student_scores (
                student_id INT NOT NULL,
                subject_id INT NOT NULL,
                score INT NOT NULL CHECK (score BETWEEN 0 AND 100),
                PRIMARY KEY (student_id, subject_id),
                FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
                FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
            );
        `)
        console.log("sukses membuat tabel student_scores")

        await pool.query(`
            INSERT INTO students ("name",gender) VALUES
                ('Jack Williams','Male'),
                ('John Smith','Male'),
                ('Mary White','Female'),
                ('Adam Davis','Male'),
                ('Steve Anderson','Male'),
                ('Jennie Taylor','Female'),
                ('Robert Brown','Male'),
                ('Grace Olivia','Female'),
                ('Ricky Westwood','Male'),
                ('Tom Henderson','Male');
        `)
        console.log("sukses menambahkan data tabel students")

        await pool.query(`
            INSERT INTO subjects ("name") VALUES
                ('Physics'),
                ('Chemistry'),
                ('Biology');
        `)
        console.log("sukses menambahkan data tabel subjects")

        await pool.query(`
            INSERT INTO student_scores (student_id,subject_id,score) VALUES
                (1,1,85),
                (1,2,78),
                (1,3,90),
                (2,1,88),
                (2,2,76),
                (2,3,92),
                (3,1,70),
                (3,2,80),
                (3,3,60),
                (4,1,95),
                (4,2,82),
                (4,3,74),
                (5,1,67),
                (5,2,91),
                (5,3,85),
                (6,1,88),
                (6,2,77),
                (6,3,93),
                (7,1,72),
                (7,2,68),
                (7,3,81),
                (8,1,94),
                (8,2,79),
                (8,3,87),
                (9,1,66),
                (9,2,90),
                (9,3,73),
                (10,1,78),
                (10,2,85),
                (10,3,88);
        `)
        console.log("sukses menambahkan data tabel student_scores")
        console.log("-----Sukses Menambahkan db dummy-----")

    } catch (error) {
        console.error("Error creating dummy data:", error);
    }
}

createDummyData()