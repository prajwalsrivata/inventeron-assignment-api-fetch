async function getUsers() {
  const container = document.getElementById("users");
  container.innerHTML = "Loading...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Network response failed");
    }

    const users = await response.json();

    container.innerHTML = "";

    users.forEach(user => {
      const div = document.createElement("div");
      div.className = "user-card";

      div.innerHTML = `
        <strong>${user.name}</strong><br>
        Email: ${user.email}<br>
        City: ${user.address.city}
      `;

      container.appendChild(div);
    });

  } catch (error) {
    container.innerHTML = `<span style="color:red;">Error loading users</span>`;
    console.error(error);
  }
}