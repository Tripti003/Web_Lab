
import React from "react";
import "./App.css";

class App extends React.Component {
    constructor() {
        super();

        this.state = {
            issues: [],
            issue: "",
            status: "Open"
        };

        this.addIssue = this.addIssue.bind(this);
    }

    async componentDidMount() {
        try {
            const response = await fetch("API_URL");
            const data = await response.json();

            this.setState({
                issues: data
            });
        } catch (error) {
            console.error("Error fetching issues:", error);
        }
    }

    addIssue(e) {
        e.preventDefault();

        if (!this.state.issue.trim()) {
            alert("Please enter an issue");
            return;
        }

        const issues = [...this.state.issues];

        issues.push({
            id: issues.length + 1,
            issue: this.state.issue,
            status: this.state.status
        });

        this.setState({
            issues: issues,
            issue: "",
            status: "Open"
        });
    }

    render() {
        return (
            <div>
                <h1>Issue Tracker</h1>

                <h2>Issue Details</h2>

                <table border="1">
                    <tbody>
                        <tr>
                            <th>ID</th>
                            <th>Issue</th>
                            <th>Status</th>
                        </tr>

                        {this.state.issues.map(function(issue) {
                            return (
                                <tr key={issue.id}>
                                    <td>{issue.id}</td>
                                    <td>{issue.issue}</td>
                                    <td>{issue.status}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                <h2>Add Issue</h2>

                <form onSubmit={this.addIssue}>
                    Issue:

                    <input
                        type="text"
                        value={this.state.issue}
                        onChange={(e) => {
                            this.setState({
                                issue: e.target.value
                            });
                        }}
                    />

                    <br /><br />

                    Status:

                    <select
                        value={this.state.status}
                        onChange={(e) => {
                            this.setState({
                                status: e.target.value
                            });
                        }}
                    >
                        <option>Open</option>
                        <option>Closed</option>
                    </select>

                    <br /><br />

                    <button type="submit">
                        Add Issue
                    </button>
                </form>
            </div>
        );
    }
}

export default App;
