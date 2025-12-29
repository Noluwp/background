const uploadInput = document.getElementById('upload');
const originalImg = document.getElementById('originalImage');
const canvas = document.getElementById('resultCanvas');
const downloadBtn = document.getElementById('downloadBtn');

uploadInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Показываем оригинал
    originalImg.src = URL.createObjectURL(file);

    try {
        console.log("Обработка началась...");
        // Вызов функции удаления фона
        const blob = await imglyRemoveBackground(file);
        
        // Рендерим результат на Canvas
        const url = URL.createObjectURL(blob);
        const ctx = canvas.getContext('2d');
        const img = new Image();
        
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            downloadBtn.disabled = false;
        };
        img.src = url;

        // Настройка скачивания
        downloadBtn.onclick = () => {
            const link = document.createElement('a');
            link.href = url;
            link.download = 'removed_bg.png';
            link.click();
        };

    } catch (error) {
        console.error("Ошибка при удалении фона:", error);
        alert("Произошла ошибка при обработке.");
    }
});