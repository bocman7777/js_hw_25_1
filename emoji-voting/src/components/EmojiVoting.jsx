import React from "react";

class EmojiVoting extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            votes: this.loadVotes(),
            winner: null
        };
    }

    loadVotes() {
        const savedVotes = localStorage.getItem("emojiVotes");
        if (savedVotes) {
            return JSON.parse(savedVotes);
        }
        return { "😀": 0, "😢": 0, "😎": 0, "😍": 0, "🤔": 0 };
    }

    saveVotes(votes) {
        localStorage.setItem("emojiVotes", JSON.stringify(votes));
    }

    handleVote = (emoji) => {
        this.setState(
            (prevState) => {
                const updatedVotes = {
                    ...prevState.votes,
                    [emoji]: prevState.votes[emoji] + 1
                };
                return { votes: updatedVotes };
            },
            () => this.saveVotes(this.state.votes)
        );
    };

    showResults = () => {
        const votes = this.state.votes;
        let maxVotes = -1;
        let winner = null;
        for (let emoji in votes) {
            if (votes[emoji] > maxVotes) {
                maxVotes = votes[emoji];
                winner = emoji;
            }
        }
        this.setState({ winner });
    };

    clearResults = () => {
        const clearedVotes = {};
        for (let emoji in this.state.votes) {
            clearedVotes[emoji] = 0;
        }
        this.setState({ votes: clearedVotes, winner: null }, () => {
            localStorage.removeItem("emojiVotes");
        });
    };

    render() {
        const { votes, winner } = this.state;

        return React.createElement(
            "div",
            { style: { textAlign: "center", fontFamily: "Arial", marginTop: "50px" } },
            React.createElement("h1", null, "Emoji Voting"),
            React.createElement(
                "div",
                { style: { fontSize: "2rem", marginBottom: "20px" } },
                Object.keys(votes).map((emoji) =>
                    React.createElement(
                        "div",
                        { key: emoji, style: { margin: "10px" } },
                        React.createElement(
                            "button",
                            {
                                style: { fontSize: "2rem", marginRight: "10px" },
                                onClick: () => this.handleVote(emoji)
                            },
                            emoji
                        ),
                        React.createElement("span", null, votes[emoji], " votes")
                    )
                )
            ),
            React.createElement(
                "div",
                { style: { marginTop: "30px" } },
                React.createElement(
                    "button",
                    { onClick: this.showResults, style: { marginRight: "10px" } },
                    "Show Results"
                ),
                React.createElement("button", { onClick: this.clearResults }, "Очистити результати")
            ),
            winner &&
            React.createElement(
                "div",
                { style: { marginTop: "20px", fontSize: "2rem" } },
                `🏆 Winner: ${winner} (${votes[winner]} votes)`
            )
        );
    }
}

export default EmojiVoting;
