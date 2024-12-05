export function LeaderboardView() {
  return (
    <div className="flex items-center justify-center">
      <table className="table-fixed ">
        <thead>
          <tr className="border border-black">
            <th className="border border-black px-48 md:px-4">No.</th>
            <th className="border border-black px-48">Name</th>
            <th className="border border-black px-48">Score</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border border-black">
            <td className="py-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/47/Gold_medal_icon.svg
                "
                className="h-6 w-6"
              />
            </td>
            <td className="border border-black">test</td>
            <td>test</td>
          </tr>
          <tr className="border border-black">
            <td className="py-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/2/2e/Silver_medal_icon.svg
                "
                className="h-6 w-6"
              />
            </td>
            <td className="border border-black"></td>
            <td></td>
          </tr>
          <tr className="border border-black">
            <td className="py-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/8/89/Bronze_medal_icon.svg
                "
                className="h-6 w-6"
              />
            </td>
            <td className="border border-black"></td>
            <td></td>
          </tr>
          <tr className="border border-black">
            <td className="py-4">4</td>
            <td className="border border-black"></td>
            <td></td>
          </tr>
          <tr className="border border-black">
            <td className="py-4">5</td>
            <td className="border border-black"></td>
            <td></td>
          </tr>
          <tr className="border border-black">
            <td className="py-4">6</td>
            <td className="border border-black"></td>
            <td></td>
          </tr>
          <tr className="border border-black">
            <td className="py-4">7</td>
            <td className="border border-black"></td>
            <td></td>
          </tr>
          <tr className="border border-black">
            <td className="py-4">8</td>
            <td className="border border-black"></td>
            <td></td>
          </tr>
          <tr className="border border-black">
            <td className="py-4">9</td>
            <td className="border border-black"></td>
            <td></td>
          </tr>
          <tr className="border border-black">
            <td className="py-4">10</td>
            <td className="border border-black"></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
