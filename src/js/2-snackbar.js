import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const form = document.querySelector('.form');

form.addEventListener('submit', event => {
	event.preventDefault();

	const ms = Number(form.elements['delay'].value);
	const radio = form.elements['state'].value;

	const promise = new Promise((resolve, reject) => {
		setTimeout(() => {
			if (radio === 'fulfilled') {
				resolve(`Fulfilled promise in ${ms}ms`);
			} else {
				reject(`Rejected promise in ${ms}ms`);
			}
		}, ms);
	});

	promise
		.then(message => {
			iziToast.success({
				message,
				position: 'topRight',
				timeout: 3000,
			});
		})

		.catch(message => {
			iziToast.error({
				message,
				position: 'topRight',
				timeout: 3000,
			});
		});
});