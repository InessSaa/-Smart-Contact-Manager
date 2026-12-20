//!  variable
var fullName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var emailAddress = document.getElementById("emailAddress");
var address = document.getElementById("address");
var group = document.getElementById("group");
var notes = document.getElementById("notes");
var isFavorite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");
var saveContactBtn = document.getElementById("saveContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");
var addContactModalLabel = document.getElementById("addContactModalLabel");
var contacts = JSON.parse(localStorage.getItem("contacts")) || [];
var editIndex = 0;
var searchInput = document.getElementById("searchInput");
var avatar;
//! Events
saveContactBtn.addEventListener("click", saveContactFn);
updateContactBtn.addEventListener("click", updateContact);
emailAddress.addEventListener("input", checkEmail);
fullName.addEventListener("input", checkName);
phoneNumber.addEventListener("input", checkPhone);
searchInput.addEventListener("input", searchContact);
//! functions
displayContact(contacts);
function saveContactFn() {
  var contact = {
    name: fullName.value,
    phone: phoneNumber.value,
    email: emailAddress.value,
    address: address.value,
    group: group.value,
    notes: notes.value,
    isEmergency: isEmergency.checked,
    isFavorite: isFavorite.checked,
  };
  if (!validationName(fullName.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid name",
      text: "Name should contain only letters and spaces (2-50 characters) ",
    });
    return;
  }

  if (!validationPhone(phoneNumber.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number ",
    });
    return;
  }

  if (
    emailAddress.value.trim() !== "" &&
    !validationEmail(emailAddress.value)
  ) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "please enter a valid email adress",
    });
    return;
  }

  contacts.push(contact);
  localStorage.setItem("contacts", JSON.stringify(contacts));
  clearData();
  hideModal();
  Swal.fire({
    title: "Added!",
    text: `Added new contact ${contact.name} successfully!`,
    icon: "success",
    timer: 2000,
    showConfirmButton: false,
  });

  displayContact(contacts);
}
function hideModal() {
  const myModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("addContactModal"),
  );
  myModal.hide();
}
function clearData() {
  fullName.value = "";
  phoneNumber.value = "";
  emailAddress.value = "";
  address.value = "";
  group.value = "";
  notes.value = "";
  isFavorite.value = false;
  isEmergency.value = false;

  updateContactBtn.classList.replace("d-flex", "d-none");
  saveContactBtn.classList.replace("d-none", "d-flex");
  addContactModalLabel.innerHTML = " Add New Contact";
}
// display contact

function displayContact() {
  var contactList = "";
  var favCounter = 0;
  var emergCounter = 0;
  var cartona1 = "";
  var cartona2 = "";
  var avatar = "";
  if (contacts.length != 0) {
    contacts.forEach(function (contact, i) {
      avatar = firstChars(contact.name);
      if (contact.isFavorite) {
        favCounter++;
        // fav list

        cartona1 += `
                <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: ${avatar.color}">
                     ${avatar.name}
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${contact.name}</h5>
                    <p>${contact.phone}</p>
                  </div>
                  <button class=" contact-action call">
                     <a class="contact-action call" href="tel:${contact.phone}" title="Call">
                     <i class="fas fa-phone"></i>
                  </a>
                  </button>
                </div>
`;
      }
      if (contact.isEmergency) {
        emergCounter++;

        cartona2 += `
                <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: ${avatar.color}">
                    ${avatar.name}
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${contact.name}</h5>
                    <p>${contact.phone}</p>
                  </div>
                  <button class=" contact-action call">
                      <a class="contact-action call" href="tel:${contact.phone}" title="Call">
                        <i class="fas fa-phone"></i>
                      </a>
                  </button>
                </div>
`;
      }

      contactList += `
          <div class="col-md-6">
               <div class="contact-card">
                <div class="contact-header">
                  <div class="contact-avatar  ${contact.isFavorite ? "favorite" : ""} ${contact.isEmergency ? "emergency" : ""} "
                   style="background:${avatar.color}">
                    ${avatar.name}
                  </div>
                  <div class="contact-info">
                    <h4>${contact.name}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${contact.phone}</span>
                  </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${contact.email}</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${contact.address}</span>
                  </div>
                </div>
                
                  <div class="contact-tags">
                  <span class="tag ${contact.group} ${contact.group ? "d-flex" : "d-none"}">${contact.group}</span>
                    <span class="tag emergency ${contact.isEmergency ? "d-flex" : "d-none"}">
                    <i class="fas fa-heartbeat"></i> Emergency
                  </span>
                </div>
                <div class="contact-actions">
                  <button class="contact-action call" title="Call">
                  <a class="contact-action call" href="tel:${contact.phone}" title="Call">
                     <i class="fas fa-phone"></i>
                  </a>
                   
                  </button>
                  <button class="contact-action email" title="Email">
                  <a class="contact-action email" href="mailto:${contact.email}" title="Email">
                     <i class="fas fa-envelope"></i>
                   </a>
                    
                  </button>
                  <button class="contact-action  favorite ${contact.isFavorite ? "active" : ""}" title="Favorite" onclick="changeFav(${i})">
                    <i class="far fa-star"></i>
                  </button>
                  <button class="contact-action  emergency ${contact.isEmergency ? "active" : ""}" title="Emergency" onclick="changeEmerg(${i})">
                    <i class="far fa-heart"></i>
                  </button>
                  <button   data-bs-toggle="modal"
            data-bs-target="#addContactModal" class="contact-action" title="Edit" onclick="setUpUpdate(${i})">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button class="contact-action delete" title="Delete" onclick="deleteContact(${i})">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
              </div>
    `;
    });
  }

  document.getElementById("rowData").innerHTML = contactList;
  document.getElementById("favoritesList").innerHTML = cartona1;
  document.getElementById("emergencyList").innerHTML = cartona2;
  document.getElementById("totalContacts").innerHTML = contacts.length;
  document.getElementById("favoritesCount").innerHTML = favCounter;
  document.getElementById("emergencyCount").innerHTML = emergCounter;
}

function changeEmerg(index) {
  contacts[index].isEmergency = !contacts[index].isEmergency;
  displayContact();
}

function changeFav(index) {
  contacts[index].isFavorite = !contacts[index].isFavorite;
  displayContact();
}

function firstChars(fullname) {
  var colors = [
    "#FF0000",
    "#0000FF",
    "#008000",
    "#800080",
    "#682aa5",
    "#008080",
    "#FFD700",
    "#f98542",
    "#4B0082",
    "#7FFF00",
    "#c90d84",

    "#6366F1",
    "#3B82F6",
    "#F97316",
    "#EF4444",
    "#EC4899",
    "#EAB308",
    "#10B981",
  ];
  let alph = "";
  fullname
    .trim()
    .split(" ")
    .forEach((w) => {
      alph += w.charAt(0);
    });
  console.log("alph", alph);

  let avatar = {
    color: colors[Math.floor(Math.random() * colors.length)],
    name: alph.slice(0, 2).toUpperCase(),
  };
  console.log("avatar", avatar);
  return avatar;
}

function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "Are you sure to delete this contact!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#10B981",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contacts.splice(index, 1);
      localStorage.setItem("contacts", JSON.stringify(contacts));
      displayContact();
      Swal.fire({
        title: "Deleted!",
        text: " the contact has been deleted.",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  });
}

function setUpUpdate(i) {
  fullName.value = contacts[i].name;
  phoneNumber.value = contacts[i].phone;
  emailAddress.value = contacts[i].email;
  address.value = contacts[i].address;
  group.value = contacts[i].group;
  notes.value = contacts[i].notes;
  isEmergency.checked = contacts[i].isEmergency;
  isFavorite.checked = contacts[i].isFavorite;

  updateContactBtn.classList.replace("d-none", "d-flex");
  saveContactBtn.classList.replace("d-flex", "d-none");
  addContactModalLabel.innerHTML = " Update Contact";
  editIndex = i;
}

function updateContact() {
  var contactEdited = {
    name: fullName.value,
    phone: phoneNumber.value,
    email: emailAddress.value,
    address: address.value,
    group: group.value,
    notes: notes.value,
    isEmergency: isEmergency.checked,
    isFavorite: isFavorite.checked,
  };
  console.log(contactEdited.group);
  console.log(contactEdited);
  if (!validationName(fullName.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid name",
      text: "Name should contain only letters and spaces (2-50 characters) ",
    });
    return;
  }

  if (!validationPhone(phoneNumber.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number ",
    });
    return;
  }

  if (
    emailAddress.value.trim() !== "" &&
    !validationEmail(emailAddress.value)
  ) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "please enter a valid email adress",
    });
    return;
  }
  contacts.splice(editIndex, 1, contactEdited);
  if (searchInput.value == "") {
    displayContact();
  } else {
    searchContact();
  }
  localStorage.setItem("contacts", JSON.stringify(contacts));
  Swal.fire({
    title: "Updated!",
    text: `the contact ${contactEdited.name} updated successfuly.`,
    icon: "success",
    timer: 2000,
    showConfirmButton: false,
  });
  clearData();
  hideModal();
}
function validationEmail(email) {
  var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email.trim());
}

function checkEmail() {
  if (emailAddress.value.trim() === "") {
    emailAddress.classList.remove("is-invalid", "is-valid");
    return;
  }
  if (validationEmail(emailAddress.value)) {
    emailAddress.classList.remove("is-invalid");
    emailAddress.classList.add("is-valid");
  } else {
    emailAddress.classList.add("is-invalid");
    emailAddress.classList.remove("is-valid");
  }
}
function validationName(name) {
  var nameRegex = /^[\u0600-\u06FFa-zA-ZÀ-ÿ\s]{2,50}$/;
  return nameRegex.test(name.trim());
}
function checkName() {
  if (fullName.value.trim() === "") {
    fullName.classList.remove("is-invalid", "is-valid");
    return;
  }
  if (validationName(fullName.value)) {
    fullName.classList.remove("is-invalid");
    fullName.classList.add("is-valid");
  } else {
    fullName.classList.add("is-invalid");
    fullName.classList.remove("is-valid");
  }
}

//
function validationPhone(phone) {
  var phoneRegex = /^(?:\+20|0020|0)?1[0125][0-9]{8}$/;
  return phoneRegex.test(phone.trim());
}
function checkPhone() {
  if (phoneNumber.value.trim() === "") {
    phoneNumber.classList.remove("is-invalid", "is-valid");
    return;
  }
  if (validationPhone(phoneNumber.value)) {
    phoneNumber.classList.remove("is-invalid");
    phoneNumber.classList.add("is-valid");
  } else {
    phoneNumber.classList.add("is-invalid");
    phoneNumber.classList.remove("is-valid");
  }
}
function searchContact() {
  var searchList = "";
  var searchValue = searchInput.value.trim().toLowerCase();
  contacts.forEach((contact, i) => {
    if (contact.name.toLowerCase().includes(searchValue)) {
      avatar = firstChars(contact.name);

      searchList += `
          <div class="col-md-6">
     <div class="contact-card">
                <div class="contact-header">
                  <div class="contact-avatar  ${contact.isFavorite ? "favorite" : ""} ${contact.isEmergency ? "emergency" : ""} "
                   style="background:${avatar.color}">
                    ${avatar.name}
                  </div>
                  <div class="contact-info">
                    <h4>${contact.name}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${contact.phone}</span>
                  </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${contact.email}</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${contact.address}</span>
                  </div>
                </div>
                
                  <div class="contact-tags">
                  <span class="tag ${contact.group} ${contact.group ? "d-flex" : "d-none"}">${contact.group}</span>
                    <span class="tag emergency ${contact.isEmergency ? "d-flex" : "d-none"}">
                    <i class="fas fa-heartbeat"></i> Emergency
                  </span>
                </div>
                <div class="contact-actions">
                  <button class="contact-action call" title="Call">
                    <a class="contact-action call" href="tel:${contact.phone}" title="Call">
                     <i class="fas fa-phone"></i>
                  </a>
                  </button>
                  <button class="contact-action email" title="Email">
                     <a class="contact-action email" href="mailto:${contact.email}" title="Email">
                     <i class="fas fa-envelope"></i>
                   </a>
                    
                  </button>
                  <button class="contact-action  favorite ${contact.isFavorite ? "active" : ""}" title="Favorite" onclick="changeFav(${i})">
                    <i class="far fa-star"></i>
                  </button>
                  <button class="contact-action  emergency ${contact.isEmergency ? "active" : ""}" title="Emergency" onclick="changeEmerg(${i})">
                    <i class="far fa-heart"></i>
                  </button>
                  <button   data-bs-toggle="modal"
            data-bs-target="#addContactModal" class="contact-action" title="Edit" onclick="setUpUpdate(${i})">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button class="contact-action delete" title="Delete" onclick="deleteContact(${i})">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
              </div>
    `;
    }
  });
  if (searchList === "") {
    document.getElementById("rowData").innerHTML =
      `<p class="alert alert-danger text-center ">No contacts found</p>`;
  } else {
    document.getElementById("rowData").innerHTML = searchList;
  }
}
