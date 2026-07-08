 let currentDate = new Date();

    const monthNames = [
        "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
        "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"
    ];

    const monthYearText = document.getElementById("monthYear");
    const daysContainer = document.getElementById("daysContainer");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        // 1. Shu oyda nechta kun borligini topish (30, 31, 28 yoki 29)
        const totalDaysInMonth = new Date(year, month + 1, 0).getDate();

        // 2. Oyning birinchi kuni haftaning qaysi kuniga to'g'ri kelishini topish
        const firstDayIndex = new Date(year, month, 1).getDay();

        // Sarlavhani yangilash (masalan: "Iyul 2026")
        monthYearText.innerText = `${monthNames[month]} ${year}`;

        // Avvalgi kunlarni tozalash
        daysContainer.innerHTML = "";

        // Birinchi kunga gacha bo'lgan bo'sh joylarni (kataklarni) to'ldirish
        for (let i = 0; i < firstDayIndex; i++) {
            const emptyDiv = document.createElement("div");
            emptyDiv.classList.add("empty");
            daysContainer.appendChild(emptyDiv);
        }

        // Oy kunlarini chiqarish
        const today = new Date();
        for (let day = 1; day <= totalDaysInMonth; day++) {
            const dayDiv = document.createElement("div");
            dayDiv.innerText = day;

            // Agar bugungi kun bo'lsa, uni belgilab ko'rsatish
            if (
                day === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear()
            ) {
                dayDiv.classList.add("today");
            }

            daysContainer.appendChild(dayDiv);
        }
    }

    // Tugmalar bossa oyni o'zgartirish
    prevBtn.addEventListener("click", () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextBtn.addEventListener("click", () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    // Dastlabki kalendarni chiqarish
    renderCalendar();