//direction: 1 для зсуву вперед (кодування), -1 для зсуву назад (декодування)

function caesarCipher(text, key, direction) {
    let result = '';
    
    if (isNaN(key) || key < 1) {
        return "Помилка: Ключ має бути числом > 0!";
    }

    // Я використовую один універсальний цикл, але окремі умови для мов
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        let charCode = char.charCodeAt(0);

        // Параметри для шифрування
        let startCode;
        let alphabetSize;
        let isCyrillic = false;

        // Визначення алфавіту та діапазонів

        // Латиниця
        if (char >= 'A' && char <= 'Z') {
            startCode = 'A'.charCodeAt(0);
            alphabetSize = 26;
        } else if (char >= 'a' && char <= 'z') {
            startCode = 'a'.charCodeAt(0);
            alphabetSize = 26;

        // Кирилиця
        // Коди кирилиці починаються приблизно з 1040 (великі) та 1072 (малі).
        } else if (charCode >= 1040 && charCode <= 1103) { // Діапазон А-Я та а-я, включаючи Ґ/ґ, Є/є, І/і, Ї/ї
            isCyrillic = true;
            alphabetSize = 33; // В українській мові 33 літери
            
            // Визначаємо стартовий код для регістру
            if (charCode >= 1040 && charCode <= 1071) { // Велика кирилиця (А-Я без деяких українських літер)
                 startCode = 1040; // Код "А"
            } else if (charCode >= 1072 && charCode <= 1103) { // Мала кирилиця (а-я)
                 startCode = 1072; // Код "а"
            } else {
                 // Тут складні українські літери (Ґ, Є, І, Ї). 
                 // Для простоти, щоб працював зсув, поки що їх проігноруємо в цьому блоці
                 // і оброблятимемо їх як спеціальні символи, якщо вони виходять за рамки простого зсуву
            }
        
        } else {
            // Якщо не літера (пробіл, знак, або необроблені спец. символи кирилиці)
            result += char;
            continue; 
        }

        // Обчислення зсуву (працює однаково для обох мов)
        
        // Позиція літери у своєму алфавіті (0 до N-1)
        let currentPos = charCode - startCode;
            
        // Нова позиція: (поточна позиція + зсув * напрямок)
        let newPos = currentPos + (key * direction);
            
        // Обгортання (модульна арифметика)
        if (newPos < 0) {
            newPos += alphabetSize;
        }
            
        // Повертаємося до ASCII-коду
        result += String.fromCharCode((newPos % alphabetSize) + startCode);
    }

    return result;
}

function encodeCaesar(text, key) {
    return caesarCipher(text, key, 1);
}

function decodeCaesar(encryptedText, key) {
    return caesarCipher(encryptedText, key, -1);
}

function handleCipher(operation) {
    const inputText = document.getElementById('textInput').value;
    const keyElement = document.getElementById('cipherKey');
    const resultDiv = document.getElementById('resultOutput');
    
    let key = parseInt(keyElement.value);

    if (isNaN(key) || key < 1) {
        resultDiv.textContent = "Увага! Ключ має бути додатнім числом.";
        return;
    }

    let outputText = '';
    
    if (operation === 'encode') {
        outputText = encodeCaesar(inputText, key);
        // Замінюємо вхідний текст на зашифрований для зручності декодування
        document.getElementById('textInput').value = outputText;
    } else if (operation === 'decode') {
        outputText = decodeCaesar(inputText, key);
    }

    resultDiv.textContent = outputText;
}