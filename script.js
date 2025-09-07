(function() {
    // Помощник ожидания DOM-элементов
    function waitForElement(selector, timeout = 10000) {
        return new Promise((resolve, reject) => {
            const timeWas = Date.now();
            (function check() {
                const el = document.querySelector(selector);
                if (el) return resolve(el);
                if (Date.now() - timeWas > timeout) return reject();
                requestAnimationFrame(check);
            })();
        });
    }

    // Основная функция, реализующая ваш алгоритм
    async function activatePVZFilter() {
        try {
            // 1. Ожидаем появления кнопки открытия воронки (фильтра)
            const funnelBtn = await waitForElement('span.cdek-lis35q', 5000);
            funnelBtn.click();

            // 2. Ожидаем появления radio-кнопки "Только ПВЗ"
            const pvzRadioInput = await waitForElement('input[type="radio"].cdek-wa75fd[value="PVZ"]', 2000);

            // 3. Активируем её (кликаем)
            pvzRadioInput.click();

            // 4. Дожидаемся перерисовки карты/смены фильтра
            await new Promise(res => setTimeout(res, 500));

            // 5. Закрываем фильтр (воронку), кликом по той же кнопке что и открывает
            funnelBtn.click();

        } catch(e) {
            console.warn('Не удалось автоматически выбрать "Только ПВЗ":', e);
        }
    }

    // Слушаем открытие модального окна карты после клика по вашей кнопке
    document.addEventListener('click', function(evt){
        const target = evt.target.closest('.open-pvz-btn');
        if (target) {
            waitForElement('.__ymap', 4000)
                .then(() => {
                    setTimeout(activatePVZFilter, 2000);
                });
        }
    });
})();
