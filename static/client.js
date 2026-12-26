// Built from src/client.jsx by 'npm run build'. Edit that file, not this one.
let root = document.getElementById("root");
let base = window.location.pathname.replace(/\/[^/]*$/, "");
let socket = io({ path: base + "/socket.io" });
function clock(time) {
  return new Date(time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
}
class TextForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = { value: "" };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }
  handleChange(e) {
    this.setState({ value: e.target.value });
  }
  handleSubmit(e) {
    e.preventDefault();
    let value = this.state.value.trim();
    if (value === "") {
      return;
    }
    ;
    this.props.onSubmit(value);
    this.setState({ value: "" });
  }
  render() {
    return /* @__PURE__ */ React.createElement("form", { onSubmit: this.handleSubmit }, /* @__PURE__ */ React.createElement("label", null, this.props.label, /* @__PURE__ */ React.createElement("input", { type: "text", value: this.state.value, onChange: this.handleChange, maxLength: this.props.maxLength, autoFocus: true })), /* @__PURE__ */ React.createElement("input", { type: "submit", value: this.props.button }));
  }
}
function ChatHistory(props) {
  const listChats = props.chats.map(
    (chat, i) => /* @__PURE__ */ React.createElement("li", { key: i }, `${clock(chat.timeStamp)} ${chat.user}: ${chat.body}`)
  );
  return /* @__PURE__ */ React.createElement("ul", null, listChats);
}
function UserList(props) {
  const listUsers = props.users.map(
    (user) => /* @__PURE__ */ React.createElement("li", { key: user.id }, user.name + " (joined " + clock(user.joinTime) + ")")
  );
  return /* @__PURE__ */ React.createElement("ul", null, listUsers);
}
class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { users: [], messages: [], notices: [], wantedName: null, error: "" };
    this.join = this.join.bind(this);
    this.say = this.say.bind(this);
  }
  componentDidMount() {
    socket.on("status", (users) => this.setState({ users }));
    socket.on("message", (data) => {
      if (Array.isArray(data)) {
        this.setState({ messages: data });
      } else {
        let notice = { body: data, user: "THE SERVER", timeStamp: (/* @__PURE__ */ new Date()).toISOString() };
        this.setState({ notices: [notice].concat(this.state.notices) });
      }
    });
    socket.on("connect", () => {
      if (this.state.wantedName) {
        this.join(this.state.wantedName);
      }
      ;
    });
  }
  join(name) {
    this.setState({ wantedName: name, error: "" });
    socket.emit("message", { name }, (error) => {
      this.setState({ wantedName: null, error: `${error}try another` });
    });
  }
  say(text) {
    socket.emit("message", text);
  }
  render() {
    let me = this.state.users.find((user) => user.id === socket.id);
    let chats = this.state.messages.concat(this.state.notices).sort((a, b) => new Date(b.timeStamp) - new Date(a.timeStamp));
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", null, "who's here"), /* @__PURE__ */ React.createElement(UserList, { users: this.state.users }), me ? /* @__PURE__ */ React.createElement(TextForm, { key: "say", label: `${me.name} says: `, button: "Send", maxLength: 500, onSubmit: this.say }) : /* @__PURE__ */ React.createElement(TextForm, { key: "join", label: "your name: ", button: "Join", maxLength: 24, onSubmit: this.join }), /* @__PURE__ */ React.createElement("p", { className: "error" }, this.state.error), /* @__PURE__ */ React.createElement(ChatHistory, { chats }));
  }
}
ReactDOM.render(/* @__PURE__ */ React.createElement(App, null), root);
