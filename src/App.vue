<template>
  <Calendar :initialDate="initialDate" @date-selected="handleDateSelect" />
</template>

<script setup>
import Calendar from "@/components/Calendar.vue"
import { ref } from "vue";

const initialDate = ref('2012-12-12');
const selectedDate = ref(null)

const handleDateSelect = (date) => {
  selectedDate.value = date;
  console.log('seelcted: ', selectedDate.value);
}
</script>

<style scoped></style>
