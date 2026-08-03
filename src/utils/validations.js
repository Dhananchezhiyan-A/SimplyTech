export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const cleaned = phone.replace(/\s/g, '');
  return cleaned.length >= 10;
};

export const validateRequired = (value) => value && value.trim().length > 0;

export const validateContactForm = (data) => {
  const errors = {};

  if (!validateRequired(data.name)) errors.name = 'Name is required';
  if (!validateRequired(data.email)) errors.email = 'Email is required';
  else if (!validateEmail(data.email)) errors.email = 'Please enter a valid email';
  if (data.phone && !validatePhone(data.phone)) errors.phone = 'Please enter a valid phone number';
  if (!validateRequired(data.message)) errors.message = 'Message is required';

  return errors;
};

export const validateQuoteForm = (data) => {
  const errors = validateContactForm(data);
  if (!validateRequired(data.company)) errors.company = 'Company name is required';
  if (!validateRequired(data.service)) errors.service = 'Please select a service';
  return errors;
};
