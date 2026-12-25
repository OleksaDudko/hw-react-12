import { Component } from "react";
import { nanoid } from "nanoid";

import ContactForm from "./components/ContactForm/ContactForm";
import ContactList from "./components/ContactList/ContactList";
import Filter from "./components/Filter/Filter";
import { GlobalStyle } from "./GlobalStyle";

class App extends Component {
  state = {
    contacts: [],
    filter: "",
  };

  componentDidMount(){
    const saveContacts = window.localStorage.getItem("contactKey")
    if (saveContacts) {
      this.setState({
        contacts: JSON.parse(saveContacts)
      })
    }else{
      this.setState({
        contacts: this.state.contacts
      })
    }
  }

  componentDidUpdate(_, prevState){
    if (prevState.contacts.length !== this.state.contacts.length) {
      window.localStorage.setItem("contactKey", JSON.stringify(this.state.contacts))
    }
  }

  addContact = (name, number) => {
    const { contacts } = this.state;

    const isDuplicate = contacts.some(
      (contact) => contact.name.toLowerCase() === name.toLowerCase(),
    );

    if (isDuplicate) {
      alert(`${name} is already in contacts.`);
      return false;
    }

    const newContact = {
      id: nanoid(),
      name,
      number,
    };

    this.setState((prev) => ({
      contacts: [...prev.contacts, newContact],
    }));

    return true;
  };

  changeFilter = (evt) => {
    this.setState({ filter: evt.target.value });
  };

  deleteContact = (contactId) => {
    this.setState((prev) => ({
      contacts: prev.contacts.filter((contact) => contact.id !== contactId),
    }));
  };

  getVisibleContacts = () => {
    const { contacts, filter } = this.state;

    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(filter.toLowerCase()),
    );
  };

  render() {
    const { filter } = this.state;
    const visibleContacts = this.getVisibleContacts();

    return (
      <>
        <GlobalStyle />
        <h1>Phonebook</h1>
        <ContactForm addContact={this.addContact} />

        <h2>Contacts</h2>
        <Filter value={filter} onChange={this.changeFilter} />
        <ContactList
          contacts={visibleContacts}
          deleteContact={this.deleteContact}
        />
      </>
    );
  }
}

export default App;