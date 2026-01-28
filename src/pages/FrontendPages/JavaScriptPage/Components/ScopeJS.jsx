export default function ScopeJS() {
    return (
        <>
            <h3 className="lang__subheader" id="scope">
                Scope & Hoisting
            </h3>
            <pre className="lang__body">{`console.log(a); // undefined
var a = 5;`}</pre>
        </>
    );
}
