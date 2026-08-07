//Lesson-01 Introduction to React
//Exercise: Build an "About Me" Component in this file

export default function StudentWork() {
  const name = 'Maria';
  const age = 26;
  const hobbies = ['Reading', 'Hiking', 'Nature walks'];

  return (
    <div>
      <h1>About Me</h1>
      <p>
        My name is {name} and I am {age} years old.
      </p>
      <p>My hobbies include:</p>
      <ul>
        {hobbies.map((hobby) => (
          <li key={hobby}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}
