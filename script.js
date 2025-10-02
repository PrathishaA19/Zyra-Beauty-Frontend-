const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchDropdown = document.getElementById("searchDropdown");

// Toggle dropdown on input click
searchInput.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleDropdown();
});

// Toggle dropdown on search icon click
searchBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleDropdown();
});

// Function to toggle dropdown
function toggleDropdown() {
  if (searchDropdown.style.display === "block") {
    searchDropdown.style.display = "none";
  } else {
    searchDropdown.style.display = "block";
  }
}

// Close dropdown if click outside
document.addEventListener("click", (e) => {
  if (!searchInput.contains(e.target) && 
      !searchBtn.contains(e.target) && 
      !searchDropdown.contains(e.target)) {
    searchDropdown.style.display = "none";
  }
});
