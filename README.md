# 📅 Day 8 – Learning useState in React

## 📌 Topic: useState Hook

On Day 8, I learned and implemented the **useState hook** in React to manage and update form data dynamically.

---

## 🧠 What I Learned

* What is **useState**
* How to create state variables
* Handling input fields using state
* Controlled components in React
* Managing radio buttons (Yes/No)
* Real-time UI updates

---

## ⚙️ Implementation

I built a **User Form** that takes:

* Name
* Email
* Age
* Subscription Status (Yes / No)

All inputs are handled using **useState**.

---

## 💡 Code Example

### State Declaration

```js
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [age, setAge] = useState(0);
const [sub, setSub] = useState(false);
```

---

### Handling Input Changes

```js
<input 
  type="text" 
  value={name} 
  onChange={(e) => setName(e.target.value)}
/>
```

---

### Radio Button Logic

```js
<input 
  type="radio" 
  name="sub"
  checked={sub === true}
  onChange={() => setSub(true)}
/>

<input 
  type="radio" 
  name="sub"
  checked={sub === false}
  onChange={() => setSub(false)}
/>
```

---

## 🎯 Output

* Form updates instantly as user types
* Displays:

  * Name
  * Email
  * Age
  * Subscription (YES / NO)

---

## 🚀 Key Takeaways

* useState helps manage dynamic data
* Makes UI reactive and interactive
* Important concept for all React projects
* Controlled components are best practice

---

## 📈 Next Learning (Day 9)

* Form validation
* Handling submit events
* Prevent default behavior

---

## 👩‍💻 Author

**Roopa Chinchewadi**

---

✨ Day 8 completed successfully – Strong foundation in React state management!
