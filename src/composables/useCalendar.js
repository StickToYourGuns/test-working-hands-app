import { ref, computed, onMounted } from "vue";

export function useCalendar(props, emit) {
    const formatLocalDate = (date) => {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }

    const getLocaleFirstDay = () => {
        try {
            const localeObj = new Intl.Locale(locale.value);
            return localeObj.weekInfo?.firstDay ?? 1;
        } catch {
            return 1;
        }
    }

    const locale = ref('ru-RU')
    const changeLocale = () => locale.value === 'ru-RU' ? locale.value = 'en-US' : locale.value = 'ru-RU'

    const currentDate = ref(new Date())
    const selectedDate = ref(null)
    const today = ref('')

    const currentMonth = computed(() => currentDate.value.getMonth())
    const currentYear = computed(() => currentDate.value.getFullYear())

    const currentMonthName = computed(() => {
        const month = new Intl.DateTimeFormat(locale.value, { month: 'long' }).format(currentDate.value)
        return month.charAt(0).toUpperCase() + month.slice(1)
    })

    const weekdays = computed(() => {
        const days = [];
        const firstDay = getLocaleFirstDay();
        const base = new Date(2020, 0, 5);

        for (let i = 0; i < 7; i++) {
            const dayIndex = (firstDay + i) % 7;
            const date = new Date(base)
            date.setDate(base.getDate() + dayIndex);
            days.push(
                new Intl.DateTimeFormat(locale.value, { weekday: 'short' }).format(date)
            )
        }
        return days
    })

    const daysInMonth = computed(() => {
        const days = [];
        const year = currentYear.value
        const month = currentMonth.value

        const firstDayOfMonth = new Date(year, month, 1);
        const lastDayOfMonth = new Date(year, month + 1, 0);
        const lastDayPrevMonth = new Date(year, month, 0).getDate();

        const localeFirstDay = getLocaleFirstDay()
        const jsFirstDay = firstDayOfMonth.getDay()
        let offset = (jsFirstDay - localeFirstDay + 7) % 7;
        const firstWeekday = offset;

        for (let i = firstWeekday - 1; i >= 0; i--) {
            const day = lastDayPrevMonth - i;
            const date = new Date(year, month - 1, day);
            days.push({
                day: date.getDate(),
                date: formatLocalDate(date),
                isOtherMonth: true
            })
        }

        for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
            const date = new Date(year, month, i);
            days.push({
                day: i,
                date: formatLocalDate(date),
                isOtherMonth: false
            })
        }

        const remaining = 42 - days.length;
        for (let i = 1; i <= remaining; i++) {
            const date = new Date(year, month + 1, i);
            days.push({
                day: i,
                date: formatLocalDate(date),
                isOtherMonth: true
            })
        }

        return days;
    })

    const isSelected = (date) => selectedDate.value === date;
    const isToday = (date) => date === today.value;

    const prevMonth = () => {
        currentDate.value = new Date(currentYear.value, currentMonth.value - 1, 1)
    }
    const nextMonth = () => {
        currentDate.value = new Date(currentYear.value, currentMonth.value + 1, 1)
    }

    const selectDate = (date) => {
        const clicked = daysInMonth.value.find(d => d.date === date);
        if (clicked.isOtherMonth) {
            const newDate = new Date(date);
            currentDate.value = new Date(newDate.getFullYear(), newDate.getMonth(), 1)
        }
        selectedDate.value = date;
        emit('dateSelected', date)
    }

    onMounted(() => {
        const now = new Date();
        today.value = formatLocalDate(now)

        if (!props.initialDate) {
            selectedDate.value = today.value;
            return
        }

        const init = new Date(props.initialDate)
        if (!isNaN(init)) {
            currentDate.value = new Date(init.getFullYear(), init.getMonth(), 1)
            selectedDate.value = props.initialDate
        }
    });

    return {
        locale,
        currentMonthName,
        currentYear,
        weekdays,
        daysInMonth,
        changeLocale,
        isSelected,
        isToday,
        prevMonth,
        nextMonth,
        selectDate
    }
}

