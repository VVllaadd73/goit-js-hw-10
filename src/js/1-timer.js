import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";

import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const el_input = document.getElementById('datetime-picker');
const el_button = document.querySelector('button');

const el_day = document.querySelector('[data-days]');
const el_hour = document.querySelector('[data-hours]');
const el_minute = document.querySelector('[data-minutes]');
const el_second = document.querySelector('[data-seconds]');

let set_moment = null;
let timer_id = null;

el_button.disabled = true;

function pad(value) {
	return String(value).padStart(2, '0');
}

function convertMs(ms) {
	const second = 1000;
	const minute = second * 60;
	const hour = minute * 60;
	const day = hour * 24;

	const days = Math.floor(ms / day);
	const hours = Math.floor((ms % day) / hour);
	const minutes = Math.floor(((ms % day) % hour) / minute);
	const seconds = Math.floor((((ms % day) % hour) % minute) / second);

	return { days, hours, minutes, seconds };
}

function updateTimerDisplay({ days, hours, minutes, seconds }) {
	el_day.textContent = pad(days);
	el_hour.textContent = pad(hours);
	el_minute.textContent = pad(minutes);
	el_second.textContent = pad(seconds);
}

function startTimer() {
	el_button.disabled = true;
	el_input.disabled = true;

	timer_id = setInterval(() => {
		const now = new Date();
		const diff = set_moment - now;

		if (diff <= 0) {
			clearInterval(timer_id);
			updateTimerDisplay({ days: 0, hours: 0, minutes: 0, seconds: 0 });

			iziToast.success({
				title: 'Час вийшов!',
				message: 'Зворотний відлік завершено 🎉',
				position: 'topRight',
				timeout: 4000,
			});

			el_input.disabled = false;
			return;
		}

		const time = convertMs(diff);
		updateTimerDisplay(time);
	}, 1000);
}

const options = {
	enableTime: true,
	time_24hr: true,
	defaultDate: new Date(),
	minuteIncrement: 1,
	minDate: "today",

	onClose(selectedDates) {
		const selectedDate = selectedDates[0];
		const now = new Date();

		if (selectedDate <= now) {
			iziToast.error({
				title: 'Помилка',
				message: 'Оберіть дату в майбутньому!',
				position: 'topRight',
				timeout: 3000,
			});
			el_button.disabled = true;
			return;
		}

		set_moment = selectedDate;
		el_button.disabled = false;
	},
};

const fp = flatpickr(el_input, options);

el_button.addEventListener('click', startTimer);
