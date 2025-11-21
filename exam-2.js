import { pool } from "./db.js";

async function getAllScores() {
const result = await pool.query(`
    SELECT 
        students.name AS student_name,
        students.gender,
        subjects.name AS subject_name,
        student_scores.score
    FROM student_scores
    JOIN students ON student_scores.student_id = students.id
    JOIN subjects ON student_scores.subject_id = subjects.id;
`);
console.log("------Combine students, subjects, and student_scores table to get each of student score data------")
console.table(result.rows);
}

async function getScoresByGender(gender) {
const result = await pool.query(`
    SELECT 
        students.name AS student_name,
        students.gender,
        subjects.name AS subject_name,
        student_scores.score
    FROM student_scores
    JOIN students ON student_scores.student_id = students.id
    JOIN subjects ON student_scores.subject_id = subjects.id
    WHERE students.gender = $1;
`, [gender]);

console.log("------Filter combined data by gender (Male, Female)------")
console.table(result.rows);
}

async function getHighestScore() {
const result = await pool.query(`
    SELECT 
        subjects.name AS subject_name,
        students.name AS student_name,
        students.gender,
        student_scores.score
    FROM student_scores
    JOIN students ON student_scores.student_id = students.id
    JOIN subjects ON student_scores.subject_id = subjects.id
    WHERE (subjects.id, student_scores.score) IN (
        SELECT subject_id, MAX(score)
        FROM student_scores
        GROUP BY subject_id
    )
`);
console.log("------Get the highest score for every subject------")
console.table(result.rows);
}

async function getAverageScore() {
const result = await pool.query(`
    SELECT 
        students.name AS student_name,
        students.gender,
        ROUND(AVG(student_scores.score)) AS average_score
    FROM student_scores
    JOIN students ON student_scores.student_id = students.id
    GROUP BY students.id, students.name, students.gender;
`);
console.log("------Get the average score of all subjects from each student------")
console.table(result.rows);
}

async function getGrade() {
const result = await pool.query(`
    SELECT 
        students.name AS student_name,
        students.gender,
        subjects.name AS subject_name,
        student_scores.score,
        CASE
            WHEN student_scores.score >= 85 THEN 'A'
            WHEN student_scores.score >= 75 THEN 'A-'
            WHEN student_scores.score >= 70 THEN 'B+'
            WHEN student_scores.score >= 65 THEN 'B'
            WHEN student_scores.score >= 60 THEN 'B-'
            WHEN student_scores.score >= 55 THEN 'C+'
            WHEN student_scores.score >= 50 THEN 'C'
            WHEN student_scores.score >= 35 THEN 'D'
            WHEN student_scores.score >= 20 THEN 'E'
            ELSE 'F'
        END AS final_grade
    FROM student_scores
    JOIN students ON student_scores.student_id = students.id
    JOIN subjects ON student_scores.subject_id = subjects.id;
`);
console.log("------Get the final grade (letter grade) of each student subject------")
console.table(result.rows);
}


    getAllScores()
    getScoresByGender("Male") //Ganti Male/ Female untuk filter
    getHighestScore()
    getAverageScore()
    getGrade()



