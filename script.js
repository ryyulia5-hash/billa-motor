document.addEventListener('DOMContentLoaded', function() {
    const motorForm = document.getElementById('motorForm');
    const motorList = document.getElementById('motorList');
    let motors = JSON.parse(localStorage.getItem('motors')) || [];
    let editingIndex = null;

    // Render data ke tabel
    function renderMotors() {
        motorList.innerHTML = '';
        motors.forEach((motor, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${motor.nama}</td>
                <td>${motor.jenis}</td>
                <td>${motor.stok}</td>
                <td>Rp ${formatCurrency(motor.harga)}</td>
                <td>
                    <button class="btn-edit" data-index="${index}">Edit</button>
                    <button class="btn-delete" data-index="${index}">Hapus</button>
                </td>
            `;
            motorList.appendChild(row);
        });

        // Simpan ke localStorage
        localStorage.setItem('motors', JSON.stringify(motors));
    }

    // Format angka jadi mata uang
    function formatCurrency(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    // Event listener untuk submit form
    motorForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const nama = document.getElementById('namaMotor').value.trim();
        const jenis = document.getElementById('jenisMotor').value;
        const stok = parseInt(document.getElementById('stokMotor').value);
        const harga = parseInt(document.getElementById('hargaMotor').value);

        if (editingIndex !== null) {
            // Update data
            motors[editingIndex] = { nama, jenis, stok, harga };
            editingIndex = null;
        } else {
            // Tambah data baru
            motors.push({ nama, jenis, stok, harga });
        }

        // Reset form
        motorForm.reset();
        document.getElementById('stokMotor').value = "0";
        document.getElementById('jenisMotor').selectedIndex = 0;

        renderMotors();
    });

    // Event listener untuk tombol edit & hapus
    motorList.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-edit')) {
            const index = e.target.dataset.index;
            const motor = motors[index];

            document.getElementById('namaMotor').value = motor.nama;
            document.getElementById('jenisMotor').value = motor.jenis;
            document.getElementById('stokMotor').value = motor.stok;
            document.getElementById('hargaMotor').value = motor.harga;

            editingIndex = index;
        }

        if (e.target.classList.contains('btn-delete')) {
            if (confirm("Yakin ingin menghapus motor ini?")) {
                const index = e.target.dataset.index;
                motors.splice(index, 1);
                renderMotors();
            }
        }
    });

    // Inisialisasi
    renderMotors();
});
                    