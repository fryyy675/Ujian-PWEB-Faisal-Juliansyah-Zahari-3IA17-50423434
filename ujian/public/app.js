const API = "http://localhost/ujian/api";

/* =====================
   CREATE (INSERT)
===================== */
function createNote() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  fetch(`${API}/create.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, content })
  })
  .then(res => res.json())
  .then(data => {
    console.log("CREATE:", data);
    loadNotes(); // refresh tabel
  });
}

/* =====================
   READ (GET DATA)
===================== */
function loadNotes() {
  fetch(`${API}/read.php`)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("list");
      list.innerHTML = "";
      let no = 1;

      data.forEach(n => {
        list.innerHTML += `
          <tr>
            <td>${no++}</td>
            <td>${n.title}</td>
            <td>${n.content}</td>
            <td>${n.created_at}</td>
            <td class="actions">
              <button class="edit"
                onclick="editNote(${n.id}, '${n.title}', '${n.content}')">
                Edit
              </button>
              <button class="delete"
                onclick="deleteNote(${n.id})">
                Hapus
              </button>
            </td>
          </tr>
        `;
      });
    });
}

/* =====================
   UPDATE (EDIT)
===================== */
function editNote(id, oldTitle, oldContent) {
  const title = prompt("Edit Judul", oldTitle);
  const content = prompt("Edit Deskripsi", oldContent);

  if (title === null || content === null) return;

  fetch(`${API}/update.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ id, title, content })
  })
  .then(res => res.json())
  .then(data => {
    console.log("UPDATE:", data);
    loadNotes();
  });
}

/* =====================
   DELETE
===================== */
function deleteNote(id) {
  if (!confirm("Yakin mau hapus data ini?")) return;

  fetch(`${API}/delete.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ id })
  })
  .then(res => res.json())
  .then(data => {
    console.log("DELETE:", data);
    loadNotes();
  });
}

