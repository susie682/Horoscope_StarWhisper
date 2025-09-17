import React from 'react';
    import '../../styles/ZhouyiStyle/BaziTable.css';
    import '../../styles/ZhouyiStyle/Zhouyi.css';

    const tableData = [
      { item: 'Heavenly Stem', year: 'Jié Cái 劫財 (Robbing Wealth)', month: '14', day: 'Team name', hour: 'Jan 11, 2050' },
      { item: 'BaZi', year: 'Rén 壬 (Yang Water)', month: '14', day: 'Team name', hour: 'Jan 11, 2050' },
      { item: 'Earthly Branches', year: 'Company name', month: '14', day: 'Team name', hour: 'Jan 11, 2050' },
      { item: 'Five Elements', year: 'Company name', month: '14', day: 'Team name', hour: 'Jan 11, 2050' },
      { item: 'Na-Yin', year: 'Company name', month: '14', day: 'Team name', hour: 'Jan 11, 2050' },
      { item: 'Twelve Life-Stage', year: 'Company name', month: '14', day: 'Team name', hour: 'Jan 11, 2050' },
    ];

    const BaziTable = () => {
      return (
        <div className="zhouyicard bazi-table-card">
          <table className="w-full text-sm text-center">
            <thead className="text-center">
              <tr className="bazi-table-header">
                <th>Item</th>
                <th>Year Pillar</th>
                <th>Month Pillar</th>
                <th>Day Pillar</th>
                <th>Hour Pillar</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={row.item} className={`bazi-table-row ${index % 2 === 0 ? 'bg-light-purple' : 'bg-dark-purple'}`}>
                  <td className="font-bold">{row.item}</td>
                  <td>{row.year}</td>
                  <td>{row.month}</td>
                  <td>{row.day}</td>
                  <td>{row.hour}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    };

    export default BaziTable;