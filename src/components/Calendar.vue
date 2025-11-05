<template>
    <div class="calendar">
        <div class="calendar__header">
            <button class="calendar__button calendar__button--prev" @click="prevMonth"
                title="Предыдущий месяц">▲</button>
            <div class="calendar__heading">
                <span class="calendar__now">{{ `${currentMonthName} ${currentYear}` }}</span>
                <button class="calendar__button calendar__button--lang" @click="changeLocale"
                    title="Сменить язык">🌏︎</button>
            </div>
            <button class="calendar__button calendar__button--next" @click="nextMonth"
                title="Следующий месяц">▲</button>
        </div>
        <div class="calendar__weekdays">
            <div v-for="day in weekdays" :key="day">{{ day }}</div>
        </div>
        <div class="calendar__days">
            <span class="calendar__day" v-for="day in daysInMonth" :key="day.date" :class="{
                'calendar__day--other-month': day.isOtherMonth,
                'calendar__day--selected': isSelected(day.date),
                'calendar__day--today': isToday(day.date),
            }" @click="selectDate(day.date)">
                {{ day.day }}
            </span>
        </div>
    </div>
</template>

<script setup>
import { useCalendar } from "@/composables/useCalendar";

const props = defineProps({
    initialDate: {
        type: String,
        default: null
    },
    locale: {
        type: String,
        default: 'ru-RU'
    }
})

const emit = defineEmits(['dateSelected'])

const {
    changeLocale,
    currentMonthName,
    currentYear,
    weekdays,
    daysInMonth,
    isSelected,
    isToday,
    prevMonth,
    nextMonth,
    selectDate
} = useCalendar(props, emit)
</script>

<style lang="scss" scoped>
@use "@/assets/styles/calendar.scss"
</style>