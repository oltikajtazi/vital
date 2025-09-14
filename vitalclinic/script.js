document.addEventListener('DOMContentLoaded', function() {
	var serviceInput = document.getElementById('service');
	var serviceDropdown = document.querySelector('.service-dropdown');
	if (serviceInput && serviceDropdown) {
		serviceDropdown.querySelectorAll('li').forEach(function(item) {
			item.addEventListener('mousedown', function(e) {
				e.preventDefault();
				serviceInput.value = item.textContent;
				serviceDropdown.style.display = 'none';
			});
		});
		serviceInput.addEventListener('focus', function() {
			serviceDropdown.style.display = 'block';
		});
		serviceInput.addEventListener('blur', function() {
			setTimeout(function() {
				serviceDropdown.style.display = 'none';
			}, 150);
		});
	}
});
document.addEventListener('DOMContentLoaded', function() {
	var dropdown = document.querySelector('.dropdown');
	var dropbtn = document.querySelector('.dropbtn');
	if (dropdown && dropbtn) {
		dropbtn.addEventListener('click', function(e) {
			e.preventDefault();
			dropdown.classList.toggle('open');
		});
		document.addEventListener('click', function(e) {
			if (!dropdown.contains(e.target)) {
				dropdown.classList.remove('open');
			}
		});
	}
});

